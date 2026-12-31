from django.db.models import Q
from rest_framework.exceptions import ValidationError

DEFAULT_ORDERING = "-published_at"
ORDERING_MAP = {
    "-published_at": ("-published_at", "-id"),
    "published_at": ("published_at", "id"),
    "title": ("title", "id"),
    "-title": ("-title", "-id"),
    "reading_time": ("reading_time", "id"),
    "-reading_time": ("-reading_time", "-id"),
}
MAX_SEARCH_LENGTH = 100


def filter_articles(queryset, params):
    """Apply and validate the public query parameters of the article list."""
    category = params.get("category")
    if category:
        queryset = queryset.filter(category__slug=category)

    tag = params.get("tag")
    if tag:
        queryset = queryset.filter(tags__slug=tag)

    author = params.get("author")
    if author:
        queryset = queryset.filter(author__slug=author)

    featured = params.get("featured")
    if featured is not None and featured != "":
        value = featured.strip().lower()
        if value not in {"true", "false"}:
            raise ValidationError({"featured": "مقدار featured باید true یا false باشد."})
        queryset = queryset.filter(is_featured=(value == "true"))

    search = params.get("search", "").strip()[:MAX_SEARCH_LENGTH]
    if search:
        queryset = queryset.filter(
            Q(title__icontains=search) | Q(excerpt__icontains=search)
        )

    ordering = params.get("ordering") or DEFAULT_ORDERING
    if ordering not in ORDERING_MAP:
        raise ValidationError({"ordering": "مقدار ordering نامعتبر است."})
    return queryset.order_by(*ORDERING_MAP[ordering])