from django.contrib import admin

from .models import Payment
from .services import OUTCOME_SUCCESS, verify_and_finalize


@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = ("id", "order", "amount", "status", "ref_id", "created_at")
    list_filter = ("status", "gateway", "created_at")
    search_fields = ("order__number", "authority", "ref_id")
    list_select_related = ("order",)
    actions = ["verify_with_gateway"]
    readonly_fields = [field.name for field in Payment._meta.fields]

    def has_add_permission(self, request):
        return False

    def has_delete_permission(self, request, obj=None):
        return False

    @admin.action(description="Verify selected pending payments with the gateway")
    def verify_with_gateway(self, request, queryset):
        ids = list(queryset.filter(status=Payment.Status.PENDING).values_list("pk", flat=True))
        outcomes = [verify_and_finalize(payment_id) for payment_id in ids]
        self.message_user(
            request,
            f"Checked {len(ids)} payment(s); {outcomes.count(OUTCOME_SUCCESS)} verified as paid.",
        )