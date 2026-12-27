from django.conf import settings
from django.core.validators import MinValueValidator
from django.db import models
from django.db.models import Q

from apps.core.models import TimeStampedModel


class Cart(TimeStampedModel):
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="cart",
        verbose_name="user",
    )

    class Meta:
        verbose_name = "cart"
        verbose_name_plural = "carts"

    def __str__(self):
        return f"Cart of {self.user}"


class CartItem(TimeStampedModel):
    cart = models.ForeignKey(
        Cart, on_delete=models.CASCADE, related_name="items", verbose_name="cart"
    )
    product = models.ForeignKey(
        "catalog.Product", on_delete=models.CASCADE, verbose_name="product"
    )
    weight = models.ForeignKey(
        "catalog.ProductWeight", on_delete=models.CASCADE, verbose_name="weight"
    )
    grind = models.ForeignKey(
        "catalog.ProductGrind",
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        verbose_name="grind",
    )
    quantity = models.PositiveIntegerField(
        "quantity", default=1, validators=[MinValueValidator(1)]
    )

    class Meta:
        verbose_name = "cart item"
        verbose_name_plural = "cart items"
        constraints = [
            models.UniqueConstraint(
                fields=["cart", "product", "weight", "grind"],
                condition=Q(grind__isnull=False),
                name="uniq_cart_item_with_grind",
            ),
            models.UniqueConstraint(
                fields=["cart", "product", "weight"],
                condition=Q(grind__isnull=True),
                name="uniq_cart_item_without_grind",
            ),
        ]

    def __str__(self):
        return f"{self.product} x{self.quantity}"


class Order(TimeStampedModel):
    class Status(models.TextChoices):
        PENDING_PAYMENT = "pending_payment", "Pending payment"
        PAID = "paid", "Paid"
        PROCESSING = "processing", "Processing"
        SHIPPED = "shipped", "Shipped"
        DELIVERED = "delivered", "Delivered"
        CANCELLED = "cancelled", "Cancelled"

    number = models.CharField("order number", max_length=20, unique=True, editable=False)
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="orders",
        verbose_name="user",
    )
    status = models.CharField(
        "status",
        max_length=20,
        choices=Status.choices,
        default=Status.PENDING_PAYMENT,
        db_index=True,
    )

    # Address snapshot
    recipient_name = models.CharField("recipient name", max_length=100)
    recipient_phone = models.CharField("recipient phone", max_length=11)
    province = models.CharField("province", max_length=50)
    city = models.CharField("city", max_length=50)
    address_line = models.TextField("full address")
    postal_code = models.CharField("postal code", max_length=10)

    # Shipping snapshot
    shipping_method = models.ForeignKey(
        "shipping.ShippingMethod",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        verbose_name="shipping method",
    )
    shipping_method_name = models.CharField("shipping method name", max_length=100)
    shipping_cost = models.PositiveBigIntegerField("shipping cost (toman)")

    # Amounts snapshot
    products_subtotal = models.PositiveBigIntegerField("products subtotal (toman)")
    final_amount = models.PositiveBigIntegerField("final amount (toman)")

    note = models.TextField("customer note", blank=True)
    paid_at = models.DateTimeField("paid at", null=True, blank=True)

    class Meta:
        verbose_name = "order"
        verbose_name_plural = "orders"
        ordering = ["-created_at"]
        indexes = [
            models.Index(fields=["user", "-created_at"]),
            models.Index(fields=["status", "created_at"]),
        ]

    def __str__(self):
        return self.number


class OrderItem(models.Model):
    order = models.ForeignKey(
        Order, on_delete=models.CASCADE, related_name="items", verbose_name="order"
    )
    product = models.ForeignKey(
        "catalog.Product", on_delete=models.PROTECT, verbose_name="product"
    )
    # Snapshot of what the customer bought at the time of purchase
    product_name = models.CharField("product name", max_length=150)
    weight_grams = models.PositiveIntegerField("weight (grams)")
    grind_name = models.CharField("grind", max_length=100, blank=True)
    unit_price = models.PositiveBigIntegerField("unit price (toman)")
    quantity = models.PositiveIntegerField("quantity")
    line_total = models.PositiveBigIntegerField("line total (toman)")

    class Meta:
        verbose_name = "order item"
        verbose_name_plural = "order items"
        ordering = ["id"]

    def __str__(self):
        return f"{self.product_name} {self.weight_grams}g x{self.quantity}"