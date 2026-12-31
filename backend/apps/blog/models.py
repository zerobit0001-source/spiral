import math

from django.db import models
from django.db.models import Case, Count, IntegerField, Q, Value, When
from django.utils import timezone
from django.utils.html import strip_tags

from apps.catalog.validators import validate_image_size
from apps.core.models import NamedSluggedModel, TimeStampedModel
from apps.core.utils import generate_unique_slug

from .sanitizer import sanitize_html

WORDS_PER_MINUTE = 200


class Author(NamedSluggedModel):
    """Public author profile, independent from site user accounts."""

    avatar = models.ImageField(
        "avatar",
        upload_to="blog/authors/%Y/%m/",
        blank=True,
        validators=[validate_image_size],
    )
    bio = models.TextField("bio", blank=True)

    class Meta:
        verbose_name = "author"
        verbose_name_plural = "authors"
        ordering = ["name"]

    def __str__(self):
        return self.name


class Category(NamedSluggedModel):
    description = models.TextField("description", blank=True)
    image = models.ImageField(
        "image",
        upload_to="blog/categories/%Y/%m/",
        blank=True,
        validators=[validate_image_size],
    )
    meta_title = models.CharField("SEO title", max_length=70, blank=True)
    meta_description = models.CharField("SEO description", max_length=320, blank=True)
    sort_order = models.PositiveIntegerField("sort order", default=0)

    class Meta:
        verbose_name = "category"
        verbose_name_plural = "categories"
        ordering = ["sort_order", "name"]
        constraints = [
            models.UniqueConstraint(fields=["name"], name="uniq_blog_category_name"),
        ]

    def __str__(self):
        return self.name


class Tag(NamedSluggedModel):
    class Meta:
        verbose_name = "tag"
        verbose_name_plural = "tags"
        ordering = ["name"]
        constraints = [
            models.UniqueConstraint(fields=["name"], name="uniq_blog_tag_name"),
        ]

    def __str__(self):
        return self.name


class ArticleQuerySet(models.QuerySet):
    def published(self):
        """Published articles whose publish time has arrived."""
        return self.filter(
            status=Article.Status.PUBLISHED, published_at__lte=timezone.now()
        )


class Article(TimeStampedModel):
    class Status(models.TextChoices):
        DRAFT = "draft", "Draft"
        PUBLISHED = "published", "Published"

    title = models.CharField("title", max_length=200)
    slug = models.SlugField(
        "slug",
        max_length=200,
        unique=True,
        allow_unicode=True,
        blank=True,
        help_text="Leave blank to generate automatically from the title.",
    )
    excerpt = models.TextField("excerpt")
    content = models.TextField("content")
    cover_image = models.ImageField(
        "cover image",
        upload_to="blog/covers/%Y/%m/",
        blank=True,
        validators=[validate_image_size],
    )
    author = models.ForeignKey(
        Author, on_delete=models.PROTECT, related_name="articles", verbose_name="author"
    )
    category = models.ForeignKey(
        Category,
        on_delete=models.PROTECT,
        related_name="articles",
        verbose_name="category",
    )
    tags = models.ManyToManyField(
        Tag, blank=True, related_name="articles", verbose_name="tags"
    )
    status = models.CharField(
        "status", max_length=20, choices=Status.choices, default=Status.DRAFT, db_index=True
    )
    published_at = models.DateTimeField(
        "published at",
        null=True,
        blank=True,
        help_text=(
            "Leave blank to publish immediately when status is Published. "
            "A future date schedules the article."
        ),
    )
    reading_time = models.PositiveSmallIntegerField(
        "reading time (minutes)", default=1, editable=False
    )
    meta_title = models.CharField("SEO title", max_length=70, blank=True)
    meta_description = models.CharField("SEO description", max_length=320, blank=True)
    is_featured = models.BooleanField("featured", default=False)

    objects = ArticleQuerySet.as_manager()

    class Meta:
        verbose_name = "article"
        verbose_name_plural = "articles"
        ordering = ["-published_at", "-id"]
        indexes = [
            models.Index(fields=["status", "published_at"]),
        ]

    def __str__(self):
        return self.title

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = generate_unique_slug(
                type(self),
                self.title,
                instance_pk=self.pk,
                max_length=self._meta.get_field("slug").max_length,
            )
        if self.status == self.Status.PUBLISHED and self.published_at is None:
            self.published_at = timezone.now()
        self.content = sanitize_html(self.content)
        words = len(strip_tags(self.content).split())
        self.reading_time = max(1, math.ceil(words / WORDS_PER_MINUTE))
        super().save(*args, **kwargs)

    def get_related(self, limit=3):
        """Published articles ranked by: same category, shared tags, then recency."""
        tag_ids = list(self.tags.values_list("id", flat=True))
        if tag_ids:
            shared = Count("tags", filter=Q(tags__in=tag_ids), distinct=True)
        else:
            shared = Value(0, output_field=IntegerField())
        return (
            Article.objects.published()
            .exclude(pk=self.pk)
            .select_related("author", "category")
            .annotate(
                same_category=Case(
                    When(category_id=self.category_id, then=1),
                    default=0,
                    output_field=IntegerField(),
                ),
                shared_tags=shared,
            )
            .order_by("-same_category", "-shared_tags", "-published_at", "-id")[:limit]
        )