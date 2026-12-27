from django.contrib import admin

from .models import Order, OrderItem
from .services.checkout import cancel_pending_order


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0
    can_delete = False
    fields = ("product_name", "weight_grams", "grind_name", "unit_price", "quantity", "line_total")
    readonly_fields = fields

    def has_add_permission(self, request, obj=None):
        return False


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ("number", "user", "status", "final_amount", "recipient_name", "created_at")
    list_filter = ("status", "created_at")
    search_fields = ("number", "user__phone_number", "recipient_name", "recipient_phone")
    list_select_related = ("user",)
    inlines = [OrderItemInline]
    actions = ["cancel_pending"]
    readonly_fields = (
        "number",
        "user",
        "recipient_name",
        "recipient_phone",
        "province",
        "city",
        "address_line",
        "postal_code",
        "shipping_method",
        "shipping_method_name",
        "shipping_cost",
        "products_subtotal",
        "final_amount",
        "note",
        "paid_at",
        "created_at",
        "updated_at",
    )
    fieldsets = (
        (None, {"fields": ("number", "user", "status", "paid_at", "created_at", "updated_at")}),
        ("Recipient", {"fields": ("recipient_name", "recipient_phone", "province", "city", "address_line", "postal_code")}),
        ("Shipping and amounts", {"fields": ("shipping_method", "shipping_method_name", "shipping_cost", "products_subtotal", "final_amount")}),
        ("Customer note", {"fields": ("note",)}),
    )

    def has_add_permission(self, request):
        return False

    def has_delete_permission(self, request, obj=None):
        return False

    @admin.action(description="Cancel selected unpaid orders (restores stock)")
    def cancel_pending(self, request, queryset):
        ids = list(queryset.values_list("id", flat=True))
        cancelled = sum(1 for order_id in ids if cancel_pending_order(order_id))
        self.message_user(request, f"{cancelled} order(s) cancelled and stock restored.")