import logging
from datetime import timedelta

from django.conf import settings
from django.db import transaction
from django.utils import timezone
from rest_framework.exceptions import APIException, NotFound, ValidationError

from apps.orders.models import Order

from .gateways import zarinpal
from .models import Payment

logger = logging.getLogger("apps.payments")

OUTCOME_SUCCESS = "success"
OUTCOME_FAILED = "failed"
OUTCOME_PENDING = "pending"  # could not be confirmed yet; reconcile will retry


class PaymentUnavailable(APIException):
    status_code = 503
    default_code = "payment_unavailable"
    default_detail = "اتصال به درگاه پرداخت برقرار نشد. لطفاً چند دقیقه دیگر دوباره تلاش کنید."


def _mark_failed(payment, code=None, message=""):
    payment.status = Payment.Status.FAILED
    payment.error_code = code
    payment.error_message = (message or "")[:255]
    payment.save(update_fields=["status", "error_code", "error_message", "updated_at"])


def _to_int(value):
    try:
        return int(value)
    except (TypeError, ValueError):
        return None


def start_payment(user, order_number: str) -> Payment:
    order = Order.objects.filter(number=order_number, user=user).first()
    if order is None:
        raise NotFound("سفارش پیدا نشد.")
    if order.status != Order.Status.PENDING_PAYMENT or order.final_amount <= 0:
        raise ValidationError("این سفارش قابل پرداخت نیست.")
    if not settings.ZARINPAL_MERCHANT_ID:
        logger.error("ZARINPAL_MERCHANT_ID is not configured.")
        raise PaymentUnavailable()

    window = timedelta(minutes=settings.PAYMENT_GATEWAY_TIMEOUT_MINUTES)
    existing = (
        order.payments.filter(
            status=Payment.Status.PENDING, created_at__gte=timezone.now() - window
        )
        .order_by("-created_at")
        .first()
    )
    if existing:
        return existing  # still valid at the gateway: reuse the same payment link

    payment = Payment.objects.create(order=order, amount=order.final_amount)
    try:
        authority = zarinpal.request_payment(
            amount_toman=payment.amount,
            callback_url=settings.ZARINPAL_CALLBACK_URL,
            description=f"Order {order.number}",
            mobile=user.phone_number,
            order_number=order.number,
        )
    except zarinpal.ZarinpalError as exc:
        _mark_failed(payment, exc.code, exc.message)
        raise PaymentUnavailable() from exc

    payment.authority = authority
    payment.status = Payment.Status.PENDING
    payment.save(update_fields=["authority", "status", "updated_at"])
    return payment


def verify_and_finalize(payment_id: int) -> str:
    """Verify one pending payment with the gateway and update payment + order. Idempotent."""
    with transaction.atomic():
        payment = Payment.objects.select_for_update().get(pk=payment_id)
        if payment.status == Payment.Status.SUCCESS:
            return OUTCOME_SUCCESS
        if payment.status != Payment.Status.PENDING:
            return OUTCOME_FAILED

        order = Order.objects.select_for_update().get(pk=payment.order_id)
        if order.status != Order.Status.PENDING_PAYMENT:
            # Order was cancelled/expired/paid meanwhile: do NOT verify (the gateway
            # returns unverified payments to the buyer).
            _mark_failed(payment, message="Order is not payable anymore.")
            return OUTCOME_FAILED

        try:
            result = zarinpal.verify_payment(payment.authority, payment.amount)
        except zarinpal.ZarinpalError as exc:
            if exc.retryable:
                return OUTCOME_PENDING
            _mark_failed(payment, exc.code, exc.message)
            return OUTCOME_FAILED

        now = timezone.now()
        payment.status = Payment.Status.SUCCESS
        payment.ref_id = _to_int(result.get("ref_id"))
        payment.card_pan = result.get("card_pan") or ""
        payment.fee = _to_int(result.get("fee"))
        payment.verified_at = now
        payment.error_code = None
        payment.error_message = ""
        payment.save(
            update_fields=[
                "status",
                "ref_id",
                "card_pan",
                "fee",
                "verified_at",
                "error_code",
                "error_message",
                "updated_at",
            ]
        )
        order.status = Order.Status.PAID
        order.paid_at = now
        order.save(update_fields=["status", "paid_at", "updated_at"])
        return OUTCOME_SUCCESS


def handle_callback(authority: str, gateway_status: str):
    """Process the buyer's return from the gateway. Returns (payment | None, outcome)."""
    payment = None
    if authority and len(authority) <= 64:
        payment = Payment.objects.select_related("order").filter(authority=authority).first()
    if payment is None:
        return None, OUTCOME_FAILED

    if gateway_status != "OK":
        with transaction.atomic():
            locked = Payment.objects.select_for_update().get(pk=payment.pk)
            if locked.status == Payment.Status.PENDING:
                _mark_failed(locked, message="Cancelled or failed at the gateway.")
        payment.refresh_from_db()
        outcome = (
            OUTCOME_SUCCESS if payment.status == Payment.Status.SUCCESS else OUTCOME_FAILED
        )
        return payment, outcome

    outcome = verify_and_finalize(payment.pk)
    payment.refresh_from_db()
    return payment, outcome


def reconcile_pending_payments() -> dict:
    """
    Settle payments whose callback never arrived (e.g. the buyer closed the browser).
    Only payments older than the gateway window are checked, so buyers still on the
    gateway page are never marked as failed.
    """
    now = timezone.now()
    window = timedelta(minutes=settings.PAYMENT_GATEWAY_TIMEOUT_MINUTES)

    stale = Payment.objects.filter(
        status=Payment.Status.PENDING, created_at__lt=now - timedelta(hours=24)
    )
    expired = stale.update(
        status=Payment.Status.FAILED,
        error_message="Expired without a callback.",
    )

    ids = list(
        Payment.objects.filter(
            status=Payment.Status.PENDING,
            created_at__lt=now - window,
            created_at__gte=now - timedelta(hours=24),
        ).values_list("id", flat=True)
    )
    counts = {OUTCOME_SUCCESS: 0, OUTCOME_FAILED: 0, OUTCOME_PENDING: 0}
    for payment_id in ids:
        counts[verify_and_finalize(payment_id)] += 1
    counts["expired"] = expired
    return counts