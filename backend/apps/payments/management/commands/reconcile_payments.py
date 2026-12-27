from django.core.management.base import BaseCommand

from apps.payments.services import reconcile_pending_payments


class Command(BaseCommand):
    help = "Verify pending payments whose callback never arrived. Run every few minutes."

    def handle(self, *args, **options):
        counts = reconcile_pending_payments()
        self.stdout.write(
            "Reconciled payments: "
            f"{counts['success']} paid, {counts['failed']} failed, "
            f"{counts['pending']} still pending, {counts['expired']} expired."
        )