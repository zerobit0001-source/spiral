from rest_framework import serializers

from .models import ShippingMethod


class ShippingMethodSerializer(serializers.ModelSerializer):
    cost = serializers.SerializerMethodField()

    class Meta:
        model = ShippingMethod
        fields = ["id", "code", "name", "cost"]

    def get_cost(self, obj) -> int:
        return obj.get_cost(self.context.get("shop_settings"))