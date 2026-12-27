from django.contrib import admin

from .models import ShippingMethod


@admin.register(ShippingMethod)
class ShippingMethodAdmin(admin.ModelAdmin):
    list_display = ("name", "code", "cost_override", "sort_order", "is_active")
    list_editable = ("cost_override", "sort_order", "is_active")