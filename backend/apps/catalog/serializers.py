from drf_spectacular.utils import extend_schema_field
from rest_framework import serializers

from .models import (
    Category,
    Product,
    ProductAttributeValue,
    ProductGrind,
    ProductImage,
)
from .pricing import calculate_price


class CategoryBriefSerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ["id", "name", "slug"]


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ["id", "name", "slug", "description", "image"]


class ProductImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductImage
        fields = ["id", "image", "alt_text", "sort_order"]


class ProductAttributeValueSerializer(serializers.ModelSerializer):
    name = serializers.CharField(source="attribute.name")
    slug = serializers.CharField(source="attribute.slug")

    class Meta:
        model = ProductAttributeValue
        fields = ["name", "slug", "value"]


class ProductGrindSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductGrind
        fields = ["id", "name"]


class ProductWeightOutSerializer(serializers.Serializer):
    """Documentation-only shape of one entry in `weights`."""

    id = serializers.IntegerField()
    grams = serializers.IntegerField()
    price = serializers.IntegerField(help_text="Calculated price in toman")
    is_available = serializers.BooleanField()


def _weights_payload(product):
    # `product.weights` is prefetched with active weights only.
    return [
        {
            "id": weight.id,
            "grams": weight.grams,
            "price": calculate_price(
                product.base_price, product.packaging_cost, weight.grams
            ),
            "is_available": product.stock_grams >= weight.grams,
        }
        for weight in product.weights.all()
    ]


class ProductListSerializer(serializers.ModelSerializer):
    category = CategoryBriefSerializer(read_only=True)
    primary_image = serializers.SerializerMethodField()
    min_price = serializers.SerializerMethodField()
    in_stock = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = [
            "id",
            "name",
            "slug",
            "category",
            "short_description",
            "primary_image",
            "min_price",
            "in_stock",
        ]

    def get_primary_image(self, obj) -> str | None:
        images = list(obj.images.all())  # prefetched and ordered by sort_order
        if not images:
            return None
        url = images[0].image.url
        request = self.context.get("request")
        return request.build_absolute_uri(url) if request else url

    def get_min_price(self, obj) -> int | None:
        prices = [item["price"] for item in _weights_payload(obj)]
        return min(prices) if prices else None

    def get_in_stock(self, obj) -> bool:
        return any(item["is_available"] for item in _weights_payload(obj))


class ProductDetailSerializer(serializers.ModelSerializer):
    category = CategoryBriefSerializer(read_only=True)
    images = ProductImageSerializer(many=True, read_only=True)
    attributes = ProductAttributeValueSerializer(
        source="attribute_values", many=True, read_only=True
    )
    grinds = ProductGrindSerializer(many=True, read_only=True)
    weights = serializers.SerializerMethodField()
    price_per_kg = serializers.IntegerField(source="base_price", read_only=True)
    in_stock = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = [
            "id",
            "name",
            "slug",
            "category",
            "short_description",
            "description",
            "story",
            "images",
            "attributes",
            "grinds",
            "weights",
            "price_per_kg",
            "in_stock",
            "created_at",
        ]

    @extend_schema_field(ProductWeightOutSerializer(many=True))
    def get_weights(self, obj):
        return _weights_payload(obj)

    def get_in_stock(self, obj) -> bool:
        return any(item["is_available"] for item in _weights_payload(obj))