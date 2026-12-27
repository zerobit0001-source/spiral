from django.contrib import admin

from .models import ShopSettings


@admin.register(ShopSettings)
class ShopSettingsAdmin(admin.ModelAdmin):
    list_display = ("__str__", "default_shipping_cost", "max_quantity_per_item", "updated_at")

    def changelist_view(self, request, extra_context=None):
        ShopSettings.load()  # make sure the single row exists
        return super().changelist_view(request, extra_context)

    def has_add_permission(self, request):
        return not ShopSettings.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False