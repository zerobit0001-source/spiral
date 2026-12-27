from django.db import models
from django.db.models import Q

from apps.core.models import TimeStampedModel


class Payment(TimeStampedModel):
    class Status(models.TextChoices):
        INITIATED = "initiated", "Initiated"
        PENDING = "pending", "Pending at gateway"
        SUCCESS = "success", "Success"
        FAILED = "failed", "Failed"

    order = models.ForeignKey(
        "orders.Order",
        on_delete=models.PROTECT,
        related_name="payments",
        verbose_name="order",
    )
    gateway = models.CharField("gateway", max_length=20, default="zarinpal")
    amount = models.PositiveBigIntegerField("amount (toman)")
    status = models.CharField(
        "status", max_length=20, choices=Status.choices, default=Status.INITIATED, db_index=True
    )
    authority = models.CharField(
        "authority", max_length=64, unique=True, null=True, blank=True
    )
    ref_id = models.PositiveBigIntegerField("reference id", null=True, blank=True)
    card_pan = models.CharField("card number (masked)", max_length=32, blank=True)
    fee = models.PositiveBigIntegerField("gateway fee", null=True, blank=True)
    error_code = models.IntegerField("error code", null=True, blank=True)
    error_message = models.CharField("error message", max_length=255, blank=True)
    verified_at = models.DateTimeField("verified at", null=True, blank=True)

    class Meta:
        verbose_name = "payment"
        verbose_name_plural = "payments"
        ordering = ["-created_at"]
        constraints = [
            models.UniqueConstraint(
                fields=["order"],
                condition=Q(status="success"),
                name="uniq_successful_payment_per_order",
            ),
        ]
        indexes = [
            models.Index(fields=["status", "created_at"]),
        ]

    def __str__(self):
        return f"{self.order.number} - {self.status} - {self.amount}"