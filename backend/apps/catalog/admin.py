from django.contrib import admin
from django.utils.html import format_html

from .models import (
    Attribute,
    Category,
    Product,
    ProductAttributeValue,
    ProductGrind,
    ProductImage,
    ProductWeight,
)


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ("name", "slug", "sort_order", "is_active")
    list_editable = ("sort_order", "is_active")
    search_fields = ("name", "slug")
    list_filter = ("is_active",)


@admin.register(Attribute)
class AttributeAdmin(admin.ModelAdmin):
    list_display = ("name", "slug", "sort_order", "is_active")
    list_editable = ("sort_order", "is_active")
    search_fields = ("name", "slug")
    list_filter = ("is_active",)


class ProductImageInline(admin.TabularInline):
    model = ProductImage
    extra = 1
    fields = ("image", "preview", "alt_text", "sort_order")
    readonly_fields = ("preview",)

    @admin.display(description="preview")
    def preview(self, obj):
        if obj.pk and obj.image:
            return format_html(
                '<img src="{}" style="height:60px;border-radius:4px;" />', obj.image.url
            )
        return "-"


class ProductAttributeValueInline(admin.TabularInline):
    model = ProductAttributeValue
    extra = 2


class ProductWeightInline(admin.TabularInline):
    model = ProductWeight
    extra = 2
    fields = ("grams", "sort_order", "is_active", "calculated_price")
    readonly_fields = ("calculated_price",)

    @admin.display(description="calculated price (toman)")
    def calculated_price(self, obj):
        if not obj.pk:
            return "-"
        return f"{obj.price:,}"


class ProductGrindInline(admin.TabularInline):
    model = ProductGrind
    extra = 2
    fields = ("name", "sort_order", "is_active")


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "category",
        "base_price",
        "stock_grams",
        "sort_order",
        "is_active",
    )
    list_editable = ("stock_grams", "sort_order", "is_active")
    list_filter = ("is_active", "category")
    search_fields = ("name", "slug", "short_description")
    list_select_related = ("category",)
    inlines = [
        ProductImageInline,
        ProductWeightInline,
        ProductGrindInline,
        ProductAttributeValueInline,
    ]
    fieldsets = (
        (None, {"fields": ("name", "slug", "category", "is_active", "sort_order")}),
        ("Content", {"fields": ("short_description", "description", "story")}),
        ("Pricing and stock", {"fields": ("base_price", "packaging_cost", "stock_grams")}),
    )