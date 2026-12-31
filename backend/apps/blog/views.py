from django.db.models import Count, Q
from django.utils import timezone
from drf_spectacular.utils import OpenApiParameter, extend_schema, extend_schema_view
from rest_framework.permissions import AllowAny
from rest_framework.viewsets import ReadOnlyModelViewSet

from .filters import filter_articles
from .models import Article, Author, Category, Tag
from .pagination import BlogPagination
from .serializers import (
    ArticleDetailSerializer,
    ArticleListSerializer,
    AuthorSerializer,
    CategoryDetailSerializer,
    CategorySerializer,
    TagSerializer,
)


def _published_count():
    """Count of published (and already visible) articles for category/tag/author."""
    return Count(
        "articles",
        filter=Q(
            articles__status=Article.Status.PUBLISHED,
            articles__published_at__lte=timezone.now(),
        ),
        distinct=True,
    )


class PublicReadOnlyViewSet(ReadOnlyModelViewSet):
    permission_classes = [AllowAny]
    authentication_classes = []
    lookup_field = "slug"


@extend_schema_view(
    list=extend_schema(
        tags=["Blog"],
        summary="List published articles",
        parameters=[
            OpenApiParameter("page", int),
            OpenApiParameter("page_size", int, description="Default 12, max 50"),
            OpenApiParameter("category", str, description="Category slug"),
            OpenApiParameter("tag", str, description="Tag slug"),
            OpenApiParameter("author", str, description="Author slug"),
            OpenApiParameter("search", str, description="Search in title and excerpt"),
            OpenApiParameter("featured", bool),
            OpenApiParameter(
                "ordering",
                str,
                description=(
                    "One of: -published_at (default), published_at, title, -title, "
                    "reading_time, -reading_time"
                ),
            ),
        ],
    ),
    retrieve=extend_schema(tags=["Blog"], summary="Article details with related articles"),
)
class ArticleViewSet(PublicReadOnlyViewSet):
    pagination_class = BlogPagination

    def get_serializer_class(self):
        if self.action == "retrieve":
            return ArticleDetailSerializer
        return ArticleListSerializer

    def get_queryset(self):
        queryset = Article.objects.published().select_related("author", "category")
        if self.action == "retrieve":
            return queryset.prefetch_related("tags")
        return filter_articles(queryset, self.request.query_params)


@extend_schema_view(
    list=extend_schema(tags=["Blog"], summary="List categories that have published articles"),
    retrieve=extend_schema(tags=["Blog"], summary="Category details with SEO"),
)
class CategoryViewSet(PublicReadOnlyViewSet):
    pagination_class = None

    def get_serializer_class(self):
        if self.action == "retrieve":
            return CategoryDetailSerializer
        return CategorySerializer

    def get_queryset(self):
        return Category.objects.annotate(article_count=_published_count()).filter(
            article_count__gt=0
        )


@extend_schema_view(
    list=extend_schema(tags=["Blog"], summary="List tags that have published articles"),
)
class TagViewSet(PublicReadOnlyViewSet):
    pagination_class = None
    serializer_class = TagSerializer
    http_method_names = ["get", "head", "options"]

    def get_queryset(self):
        return Tag.objects.annotate(article_count=_published_count()).filter(
            article_count__gt=0
        )


@extend_schema_view(
    list=extend_schema(tags=["Blog"], summary="List authors that have published articles"),
    retrieve=extend_schema(tags=["Blog"], summary="Author details"),
)
class AuthorViewSet(PublicReadOnlyViewSet):
    pagination_class = None
    serializer_class = AuthorSerializer

    def get_queryset(self):
        return Author.objects.annotate(article_count=_published_count()).filter(
            article_count__gt=0
        )