import logging
from urllib.parse import urlencode

from django.conf import settings
from django.http import HttpResponseRedirect
from django.views.decorators.http import require_GET
from drf_spectacular.utils import OpenApiParameter, extend_schema
from rest_framework.generics import ListAPIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView

from .gateways import zarinpal
from .models import Payment
from .serializers import (
    PaymentSerializer,
    PaymentStartResponseSerializer,
    PaymentStartSerializer,
)
from .services import OUTCOME_PENDING, OUTCOME_SUCCESS, handle_callback, start_payment

logger = logging.getLogger("apps.payments")


class PaymentStartView(APIView):
    permission_classes = [IsAuthenticated]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "payment_start"

    @extend_schema(
        tags=["Payments"],
        summary="Start an online payment for an unpaid order",
        request=PaymentStartSerializer,
        responses={200: PaymentStartResponseSerializer},
    )
    def post(self, request):
        serializer = PaymentStartSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        payment = start_payment(request.user, serializer.validated_data["order_number"])
        return Response(
            {
                "payment_id": payment.id,
                "order_number": payment.order.number,
                "amount": payment.amount,
                "authority": payment.authority,
                "payment_url": zarinpal.start_pay_url(payment.authority),
            }
        )


@extend_schema(
    tags=["Payments"],
    summary="List my payments",
    parameters=[OpenApiParameter("order_number", str, description="Filter by order number")],
)
class PaymentListView(ListAPIView):
    serializer_class = PaymentSerializer
    permission_classes = [IsAuthenticated]
    pagination_class = None

    def get_queryset(self):
        queryset = Payment.objects.filter(order__user=self.request.user).select_related("order")
        order_number = self.request.query_params.get("order_number")
        if order_number:
            queryset = queryset.filter(order__number=order_number)
        return queryset


@require_GET
def zarinpal_callback(request):
    """Public endpoint Zarinpal redirects the buyer to. Verifies, then redirects to the frontend."""
    authority = request.GET.get("Authority", "")
    gateway_status = request.GET.get("Status", "")

    try:
        payment, outcome = handle_callback(authority, gateway_status)
    except Exception:
        logger.exception("Unexpected error while handling the Zarinpal callback")
        payment, outcome = None, OUTCOME_PENDING

    params = {"status": outcome}
    if payment is not None:
        params["order"] = payment.order.number
        if outcome == OUTCOME_SUCCESS and payment.ref_id:
            params["ref_id"] = payment.ref_id
    return HttpResponseRedirect(f"{settings.PAYMENT_RESULT_URL}?{urlencode(params)}")