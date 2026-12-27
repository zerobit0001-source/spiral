# from datetime import timedelta
# 
# from django.conf import settings
# from django.core.management.base import BaseCommand
# from django.utils import timezone
# 
# from apps.orders.models import Order
# from apps.orders.services.checkout import cancel_pending_order
# 
# 
# class Command(BaseCommand):
#     help = "Cancel unpaid orders older than ORDER_PAYMENT_TIMEOUT_MINUTES and restore their stock."
# 
#     def handle(self, *args, **options):
#         cutoff = timezone.now() - timedelta(minutes=settings.ORDER_PAYMENT_TIMEOUT_MINUTES)
#         order_ids = list(
#             Order.objects.filter(
#                 status=Order.Status.PENDING_PAYMENT, created_at__lt=cutoff
#             ).values_list("id", flat=True)
#         )
#         cancelled = sum(1 for order_id in order_ids if cancel_pending_order(order_id))
#         self.stdout.write(f"Cancelled {cancelled} unpaid order(s).")

from datetime import timedelta

from django.apps import apps
from django.conf import settings
from django.core.management.base import BaseCommand
from django.utils import timezone

from apps.orders.models import Order
from apps.orders.services.checkout import cancel_pending_order


class Command(BaseCommand):
    help = "Cancel unpaid orders older than ORDER_PAYMENT_TIMEOUT_MINUTES and restore their stock."

    def handle(self, *args, **options):
        now = timezone.now()
        cutoff = now - timedelta(minutes=settings.ORDER_PAYMENT_TIMEOUT_MINUTES)
        orders = Order.objects.filter(
            status=Order.Status.PENDING_PAYMENT, created_at__lt=cutoff
        )

        # Keep orders that have a payment in progress at the gateway (plus a grace
        # period so that `reconcile_payments` can settle missed callbacks first).
        busy_cutoff = now - timedelta(minutes=settings.PAYMENT_GATEWAY_TIMEOUT_MINUTES + 15)
        Payment = apps.get_model("payments", "Payment")
        busy = Payment.objects.filter(
            status="pending", created_at__gte=busy_cutoff
        ).values("order_id")
        orders = orders.exclude(id__in=busy)

        order_ids = list(orders.values_list("id", flat=True))
        cancelled = sum(1 for order_id in order_ids if cancel_pending_order(order_id))
        self.stdout.write(f"Cancelled {cancelled} unpaid order(s).")