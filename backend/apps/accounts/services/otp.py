import hashlib
import hmac
import math
import secrets
from datetime import timedelta

from django.conf import settings
from django.db import IntegrityError, transaction
from django.utils import timezone
from rest_framework.exceptions import APIException, PermissionDenied, Throttled

from apps.accounts.models import OTPRequest, User

from .sms import SMSDeliveryError, send_otp_sms


class OTPInvalid(APIException):
    status_code = 400
    default_code = "otp_invalid"
    default_detail = "کد تأیید نامعتبر یا منقضی شده است."


class SMSUnavailable(APIException):
    status_code = 503
    default_code = "sms_unavailable"
    default_detail = "ارسال پیامک با خطا مواجه شد. لطفاً بعداً دوباره تلاش کنید."


def _hash_code(phone_number: str, code: str) -> str:
    key = settings.SECRET_KEY.encode()
    return hmac.new(key, f"{phone_number}:{code}".encode(), hashlib.sha256).hexdigest()


def _generate_code() -> str:
    n = settings.OTP_LENGTH
    return f"{secrets.randbelow(10**n):0{n}d}"


def request_otp(phone_number: str, ip: str | None = None) -> dict:
    now = timezone.now()
    cooldown = settings.OTP_RESEND_COOLDOWN_SECONDS

    last = (
        OTPRequest.objects.filter(phone_number=phone_number)
        .order_by("-created_at")
        .first()
    )
    if last:
        elapsed = (now - last.created_at).total_seconds()
        if elapsed < cooldown:
            wait = math.ceil(cooldown - elapsed)
            raise Throttled(
                wait=wait, detail=f"لطفاً {wait} ثانیه دیگر دوباره تلاش کنید."
            )

    recent = OTPRequest.objects.filter(
        phone_number=phone_number, created_at__gte=now - timedelta(hours=1)
    ).count()
    if recent >= settings.OTP_MAX_REQUESTS_PER_HOUR:
        raise Throttled(
            wait=3600,
            detail="تعداد درخواست‌ های کد بیش از حد مجاز است. بعداً تلاش کنید.",
        )

    code = _generate_code()
    otp = OTPRequest.objects.create(
        phone_number=phone_number,
        code_hash=_hash_code(phone_number, code),
        expires_at=now + timedelta(seconds=settings.OTP_TTL_SECONDS),
        ip_address=ip,
    )
    try:
        send_otp_sms(phone_number, code)
    except SMSDeliveryError as exc:
        otp.delete()
        raise SMSUnavailable() from exc

    return {"expires_in": settings.OTP_TTL_SECONDS, "resend_after": cooldown}


def verify_otp(phone_number: str, code: str) -> None:
    now = timezone.now()
    error = None

    with transaction.atomic():
        otp = (
            OTPRequest.objects.select_for_update()
            .filter(phone_number=phone_number, is_used=False, expires_at__gt=now)
            .order_by("-created_at")
            .first()
        )
        if otp is None:
            error = "کد تأیید نامعتبر یا منقضی شده است."
        elif otp.attempts >= settings.OTP_MAX_VERIFY_ATTEMPTS:
            error = "تعداد تلاش‌ها بیش از حد مجاز است. کد جدید درخواست کنید."
        else:
            otp.attempts += 1
            if hmac.compare_digest(otp.code_hash, _hash_code(phone_number, code)):
                otp.is_used = True
            else:
                error = "کد تأیید نادرست است."
            otp.save(update_fields=["attempts", "is_used"])

    # Raise outside the atomic block so the attempts counter is not rolled back.
    if error:
        raise OTPInvalid(error)


def get_or_create_user(phone_number: str) -> tuple[User, bool]:
    user = User.objects.filter(phone_number=phone_number).first()
    created = False
    if user is None:
        try:
            user = User.objects.create_user(phone_number=phone_number)
            created = True
        except IntegrityError:
            user = User.objects.get(phone_number=phone_number)
    if not user.is_active:
        raise PermissionDenied("حساب کاربری غیرفعال است.")
    return user, created