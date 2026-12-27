from rest_framework import serializers

from .models import Order, OrderItem


# ------------------------------------------------------------------- cart
class CartItemCreateSerializer(serializers.Serializer):
    product_id = serializers.IntegerField()
    weight_id = serializers.IntegerField()
    grind_id = serializers.IntegerField(required=False, allow_null=True)
    quantity = serializers.IntegerField(min_value=1, default=1)


class CartItemUpdateSerializer(serializers.Serializer):
    quantity = serializers.IntegerField(min_value=1)


class CartProductOutSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    name = serializers.CharField()
    slug = serializers.CharField()
    image = serializers.CharField(allow_null=True)


class CartWeightOutSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    grams = serializers.IntegerField()


class CartGrindOutSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    name = serializers.CharField()


class CartItemOutSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    product = CartProductOutSerializer()
    weight = CartWeightOutSerializer()
    grind = CartGrindOutSerializer(allow_null=True)
    quantity = serializers.IntegerField()
    unit_price = serializers.IntegerField()
    line_total = serializers.IntegerField()
    is_available = serializers.BooleanField()
    issue = serializers.CharField(
        allow_null=True,
        help_text=(
            "null, or one of: product_unavailable, weight_unavailable, "
            "grind_unavailable, grind_required, out_of_stock"
        ),
    )


class CartOutSerializer(serializers.Serializer):
    items = CartItemOutSerializer(many=True)
    total_quantity = serializers.IntegerField()
    subtotal = serializers.IntegerField()
    has_issues = serializers.BooleanField()


# ----------------------------------------------------------------- orders
class CheckoutSerializer(serializers.Serializer):
    address_id = serializers.IntegerField()
    shipping_method_id = serializers.IntegerField()
    note = serializers.CharField(max_length=500, required=False, allow_blank=True, default="")


class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = [
            "id",
            "product_id",
            "product_name",
            "weight_grams",
            "grind_name",
            "unit_price",
            "quantity",
            "line_total",
        ]


class OrderListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Order
        fields = ["number", "status", "final_amount", "created_at"]


class OrderDetailSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = [
            "number",
            "status",
            "recipient_name",
            "recipient_phone",
            "province",
            "city",
            "address_line",
            "postal_code",
            "shipping_method_name",
            "shipping_cost",
            "products_subtotal",
            "final_amount",
            "note",
            "paid_at",
            "created_at",
            "items",
        ]