from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models

from apps.core.models import NamedSluggedModel, TimeStampedModel

from .pricing import calculate_price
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

    base_price = models.PositiveBigIntegerField(
        "base price per 1 kg (toman)",
        default=0,
        validators=[MinValueValidator(1, "قیمت پایه باید بیشتر از صفر باشد.")],
    )
    packaging_cost = models.PositiveBigIntegerField(
        "packaging cost (toman)", default=0
    )
    stock_grams = models.PositiveBigIntegerField(
        "stock (grams)",
        default=0,
        help_text="Total stock in grams, e.g. 25000 = 25 kg. Never shown to customers.",
    )

    class Meta:
        verbose_name = "product"
        verbose_name_plural = "products"
        ordering = ["sort_order", "-created_at"]
        indexes = [
            models.Index(fields=["is_active", "category"]),
        ]

    def __str__(self):
        return self.name

    def price_for(self, weight_grams: int) -> int:
        return calculate_price(self.base_price, self.packaging_cost, weight_grams)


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


class ProductWeight(models.Model):
    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name="weights",
        verbose_name="product",
    )
    grams = models.PositiveIntegerField(
        "weight (grams)",
        validators=[
            MinValueValidator(1, "وزن باید بیشتر از صفر باشد."),
            MaxValueValidator(100000, "وزن بیش از حد مجاز است."),
        ],
    )
    sort_order = models.PositiveIntegerField("sort order", default=0)
    is_active = models.BooleanField("active", default=True)

    class Meta:
        verbose_name = "product weight"
        verbose_name_plural = "product weights"
        ordering = ["sort_order", "grams"]
        constraints = [
            models.UniqueConstraint(
                fields=["product", "grams"], name="uniq_product_weight"
            ),
        ]

    def __str__(self):
        return f"{self.product.name} - {self.grams}g"

    @property
    def price(self) -> int:
        return self.product.price_for(self.grams)


class ProductGrind(models.Model):
    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name="grinds",
        verbose_name="product",
    )
    name = models.CharField("name", max_length=100)
    sort_order = models.PositiveIntegerField("sort order", default=0)
    is_active = models.BooleanField("active", default=True)

    class Meta:
        verbose_name = "product grind option"
        verbose_name_plural = "product grind options"
        ordering = ["sort_order", "id"]
        constraints = [
            models.UniqueConstraint(
                fields=["product", "name"], name="uniq_product_grind"
            ),
        ]

    def __str__(self):
        return f"{self.product.name} - {self.name}"