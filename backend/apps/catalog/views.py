from django.db.models import Prefetch, Q
from drf_spectacular.utils import OpenApiParameter, extend_schema, extend_schema_view
from rest_framework.permissions import AllowAny
from rest_framework.viewsets import ReadOnlyModelViewSet

from .models import (
    Category,
    Product,
    ProductAttributeValue,
    ProductGrind,
    ProductWeight,
)
from .serializers import (
    CategorySerializer,
    ProductDetailSerializer,
    ProductListSerializer,
)

ALLOWED_ORDERING = {
    "newest": "-created_at",
    "oldest": "created_at",
    "name": "name",
    "-name": "-name",
}


@extend_schema(tags=["Categories"])
class CategoryViewSet(ReadOnlyModelViewSet):
    serializer_class = CategorySerializer
    permission_classes = [AllowAny]
    authentication_classes = []
    pagination_class = None
    lookup_field = "slug"
    queryset = Category.objects.filter(is_active=True)


@extend_schema_view(
    list=extend_schema(
        tags=["Products"],
        parameters=[
            OpenApiParameter("category", str, description="Category slug"),
            OpenApiParameter("search", str, description="Search in name and short description"),
            OpenApiParameter(
                "ordering", str, description="One of: newest, oldest, name, -name"
            ),
        ],
    ),
    retrieve=extend_schema(tags=["Products"]),
)
class ProductViewSet(ReadOnlyModelViewSet):
    permission_classes = [AllowAny]
    authentication_classes = []
    lookup_field = "slug"

    def get_serializer_class(self):
        if self.action == "retrieve":
            return ProductDetailSerializer
        return ProductListSerializer

    def get_queryset(self):
        queryset = (
            Product.objects.filter(
                is_active=True, category__is_active=True, base_price__gt=0
            )
            .select_related("category")
            .prefetch_related(
                "images",
                Prefetch(
                    "weights", queryset=ProductWeight.objects.filter(is_active=True)
                ),
            )
        )
        if self.action == "retrieve":
            return queryset.prefetch_related(
                Prefetch(
                    "grinds", queryset=ProductGrind.objects.filter(is_active=True)
                ),
                Prefetch(
                    "attribute_values",
                    queryset=ProductAttributeValue.objects.filter(
                        attribute__is_active=True
                    )
                    .select_related("attribute")
                    .order_by("attribute__sort_order", "attribute__name"),
                ),
            )

        params = self.request.query_params
        category = params.get("category")
        if category:
            queryset = queryset.filter(category__slug=category)
        search = params.get("search", "").strip()
        if search:
            queryset = queryset.filter(
                Q(name__icontains=search) | Q(short_description__icontains=search)
            )
        ordering = ALLOWED_ORDERING.get(params.get("ordering", ""))
        if ordering:
            queryset = queryset.order_by(ordering)
        return queryset