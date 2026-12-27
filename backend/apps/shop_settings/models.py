from django.core.validators import MinValueValidator
from django.db import models


class ShopSettings(models.Model):
    default_shipping_cost = models.PositiveBigIntegerField(
        "default shipping cost (toman)", default=0
    )
    max_quantity_per_item = models.PositiveSmallIntegerField(
        "max quantity per cart item",
        default=20,
        validators=[MinValueValidator(1, "حداقل مقدار ۱ است.")],
    )
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "shop settings"
        verbose_name_plural = "shop settings"

    def __str__(self):
        return "Shop settings"

    def save(self, *args, **kwargs):
        self.pk = 1
        super().save(*args, **kwargs)

    def delete(self, *args, **kwargs):
        pass  # singleton: never deleted

    @classmethod
    def load(cls):
        obj, _ = cls.objects.get_or_create(pk=1)
        return obj