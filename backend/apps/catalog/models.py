from django.db import models

from apps.core.models import NamedSluggedModel, TimeStampedModel

from .validators import validate_image_size


class Category(NamedSluggedModel):
    description = models.TextField("description", blank=True)
    image = models.ImageField(
        "image",
        upload_to="categories/%Y/%m/",
        blank=True,
        validators=[validate_image_size],
    )
    sort_order = models.PositiveIntegerField("sort order", default=0)
    is_active = models.BooleanField("active", default=True)

    class Meta:
        verbose_name = "category"
        verbose_name_plural = "categories"
        ordering = ["sort_order", "name"]
        constraints = [
            models.UniqueConstraint(fields=["name"], name="uniq_category_name"),
        ]

    def __str__(self):
        return self.name


class Attribute(NamedSluggedModel):
    """Admin-defined product attribute, e.g. origin, process, roast level, flavor notes."""

    sort_order = models.PositiveIntegerField("sort order", default=0)
    is_active = models.BooleanField("active", default=True)

    class Meta:
        verbose_name = "attribute"
        verbose_name_plural = "attributes"
        ordering = ["sort_order", "name"]
        constraints = [
            models.UniqueConstraint(fields=["name"], name="uniq_attribute_name"),
        ]

    def __str__(self):
        return self.name


class Product(NamedSluggedModel):
    category = models.ForeignKey(
        Category,
        on_delete=models.PROTECT,
        related_name="products",
        verbose_name="category",
    )
    short_description = models.CharField("short description", max_length=300, blank=True)
    description = models.TextField("description", blank=True)
    story = models.TextField("product story", blank=True)
    is_active = models.BooleanField("active", default=True)
    sort_order = models.PositiveIntegerField("sort order", default=0)

    class Meta:
        verbose_name = "product"
        verbose_name_plural = "products"
        ordering = ["sort_order", "-created_at"]
        indexes = [
            models.Index(fields=["is_active", "category"]),
        ]

    def __str__(self):
        return self.name


class ProductImage(TimeStampedModel):
    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name="images",
        verbose_name="product",
    )
    image = models.ImageField(
        "image",
        upload_to="products/%Y/%m/",
        validators=[validate_image_size],
    )
    alt_text = models.CharField("alt text", max_length=200, blank=True)
    sort_order = models.PositiveIntegerField("sort order", default=0)

    class Meta:
        verbose_name = "product image"
        verbose_name_plural = "product images"
        ordering = ["sort_order", "id"]

    def __str__(self):
        return f"{self.product.name} #{self.pk}"


class ProductAttributeValue(models.Model):
    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name="attribute_values",
        verbose_name="product",
    )
    attribute = models.ForeignKey(
        Attribute,
        on_delete=models.CASCADE,
        related_name="values",
        verbose_name="attribute",
    )
    value = models.CharField("value", max_length=255)

    class Meta:
        verbose_name = "product attribute value"
        verbose_name_plural = "product attribute values"
        constraints = [
            models.UniqueConstraint(
                fields=["product", "attribute"], name="uniq_product_attribute"
            ),
        ]

    def __str__(self):
        return f"{self.product.name} - {self.attribute.name}: {self.value}"