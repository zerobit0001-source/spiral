from django.db import models

from apps.core.models import TimeStampedModel
from apps.shop_settings.models import ShopSettings


class ShippingMethod(TimeStampedModel):
    code = models.SlugField(
        "code", max_length=30, unique=True, help_text="e.g. post, tipax, courier"
    )
    name = models.CharField("name", max_length=100)
    cost_override = models.PositiveBigIntegerField(
        "cost override (toman)",
        null=True,
        blank=True,
        help_text="Leave empty to use the global default shipping cost.",
    )
    sort_order = models.PositiveIntegerField("sort order", default=0)
    is_active = models.BooleanField("active", default=True)

    class Meta:
        verbose_name = "shipping method"
        verbose_name_plural = "shipping methods"
        ordering = ["sort_order", "id"]

    def __str__(self):
        return self.name

    def get_cost(self, shop_settings=None) -> int:
        if self.cost_override is not None:
            return self.cost_override
        return (shop_settings or ShopSettings.load()).default_shipping_cost