from django.utils.html import strip_tags
from django.utils.text import Truncator
from drf_spectacular.utils import extend_schema_field
from rest_framework import serializers

from .models import Article, Author, Category, Tag
from .sanitizer import sanitize_html

SEO_DESCRIPTION_LENGTH = 160


def _short_text(value: str) -> str:
    return Truncator(strip_tags(value or "")).chars(SEO_DESCRIPTION_LENGTH)


class SeoSerializer(serializers.Serializer):
    title = serializers.CharField()
    description = serializers.CharField()


class AuthorBriefSerializer(serializers.ModelSerializer):
    class Meta:
        model = Author
        fields = ["name", "slug", "avatar"]


class AuthorWithBioSerializer(serializers.ModelSerializer):
    class Meta:
        model = Author
        fields = ["name", "slug", "avatar", "bio"]


class AuthorSerializer(serializers.ModelSerializer):
    article_count = serializers.IntegerField(read_only=True)

    class Meta:
        model = Author
        fields = ["id", "name", "slug", "avatar", "bio", "article_count"]


class CategoryBriefSerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ["name", "slug"]


class CategorySerializer(serializers.ModelSerializer):
    article_count = serializers.IntegerField(read_only=True)

    class Meta:
        model = Category
        fields = ["id", "name", "slug", "description", "image", "article_count"]


class CategoryDetailSerializer(CategorySerializer):
    seo = serializers.SerializerMethodField()

    class Meta(CategorySerializer.Meta):
        fields = CategorySerializer.Meta.fields + ["seo"]

    @extend_schema_field(SeoSerializer)
    def get_seo(self, obj):
        return {
            "title": obj.meta_title or obj.name,
            "description": obj.meta_description or _short_text(obj.description),
        }


class TagBriefSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tag
        fields = ["name", "slug"]


class TagSerializer(serializers.ModelSerializer):
    article_count = serializers.IntegerField(read_only=True)

    class Meta:
        model = Tag
        fields = ["id", "name", "slug", "article_count"]


class ArticleListSerializer(serializers.ModelSerializer):
    author = AuthorBriefSerializer(read_only=True)
    category = CategoryBriefSerializer(read_only=True)

    class Meta:
        model = Article
        fields = [
            "id",
            "title",
            "slug",
            "excerpt",
            "cover_image",
            "author",
            "category",
            "published_at",
            "reading_time",
            "is_featured",
        ]


class ArticleDetailSerializer(serializers.ModelSerializer):
    author = AuthorWithBioSerializer(read_only=True)
    category = CategoryBriefSerializer(read_only=True)
    tags = TagBriefSerializer(many=True, read_only=True)
    content = serializers.SerializerMethodField()
    seo = serializers.SerializerMethodField()
    related_articles = serializers.SerializerMethodField()

    class Meta:
        model = Article
        fields = [
            "id",
            "title",
            "slug",
            "excerpt",
            "content",
            "cover_image",
            "author",
            "category",
            "tags",
            "published_at",
            "reading_time",
            "is_featured",
            "seo",
            "related_articles",
        ]

    def get_content(self, obj) -> str:
        # Sanitized on save as well; sanitizing again protects against bulk updates.
        return sanitize_html(obj.content)

    @extend_schema_field(SeoSerializer)
    def get_seo(self, obj):
        return {
            "title": obj.meta_title or obj.title,
            "description": obj.meta_description or _short_text(obj.excerpt),
        }

    @extend_schema_field(ArticleListSerializer(many=True))
    def get_related_articles(self, obj):
        return ArticleListSerializer(
            obj.get_related(), many=True, context=self.context
        ).data