from django.contrib import admin
from django.utils.html import format_html

from .models import Attribute, Category, Product, ProductAttributeValue, ProductImage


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
    extra = 3


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ("name", "category", "sort_order", "is_active", "created_at")
    list_editable = ("sort_order", "is_active")
    list_filter = ("is_active", "category")
    search_fields = ("name", "slug", "short_description")
    list_select_related = ("category",)
    inlines = [ProductImageInline, ProductAttributeValueInline]
    fieldsets = (
        (None, {"fields": ("name", "slug", "category", "is_active", "sort_order")}),
        ("Content", {"fields": ("short_description", "description", "story")}),
    )