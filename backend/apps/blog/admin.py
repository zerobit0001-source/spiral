from django import forms
from django.contrib import admin
from django.http import Http404, HttpResponse
from django.urls import path, reverse
from django.utils import timezone
from django.utils.html import format_html
from django.utils.safestring import mark_safe
from tinymce.widgets import TinyMCE

from .models import Article, Author, Category, Tag
from .sanitizer import sanitize_html


@admin.register(Author)
class AuthorAdmin(admin.ModelAdmin):
    list_display = ("name", "slug")
    search_fields = ("name", "slug")


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ("name", "slug", "sort_order")
    list_editable = ("sort_order",)
    search_fields = ("name", "slug")


@admin.register(Tag)
class TagAdmin(admin.ModelAdmin):
    list_display = ("name", "slug")
    search_fields = ("name", "slug")


class ArticleAdminForm(forms.ModelForm):
    class Meta:
        model = Article
        fields = "__all__"
        widgets = {"content": TinyMCE()}


@admin.register(Article)
class ArticleAdmin(admin.ModelAdmin):
    form = ArticleAdminForm
    list_display = (
        "title",
        "status",
        "category",
        "author",
        "published_at",
        "is_featured",
        "updated_at",
    )
    list_filter = ("status", "category", "author", "is_featured", "published_at")
    search_fields = ("title", "slug", "excerpt")
    list_select_related = ("category", "author")
    date_hierarchy = "published_at"
    filter_horizontal = ("tags",)
    actions = ["publish_selected", "unpublish_selected"]
    readonly_fields = ("reading_time", "created_at", "updated_at", "preview_link")
    fieldsets = (
        ("Content", {"fields": ("title", "slug", "excerpt", "content", "cover_image")}),
        ("Classification", {"fields": ("author", "category", "tags")}),
        ("Publishing", {"fields": ("status", "published_at", "is_featured", "preview_link")}),
        ("SEO", {"fields": ("meta_title", "meta_description")}),
        ("Info", {"fields": ("reading_time", "created_at", "updated_at")}),
    )

    # ---- preview (works for drafts too; staff only) ----
    def get_urls(self):
        custom = [
            path(
                "<int:object_id>/preview/",
                self.admin_site.admin_view(self.preview_view),
                name="blog_article_preview",
            )
        ]
        return custom + super().get_urls()

    def preview_view(self, request, object_id):
        article = self.get_object(request, str(object_id))
        if article is None or not self.has_view_permission(request, article):
            raise Http404
        cover = ""
        if article.cover_image:
            cover = format_html(
                '<img src="{}" style="max-width:100%;border-radius:8px;">',
                article.cover_image.url,
            )
        page = format_html(
            '<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8">'
            "<title>{}</title>"
            '<style>body{{font-family:sans-serif;max-width:760px;margin:2rem auto;'
            "padding:0 1rem;line-height:1.9}}img{{max-width:100%}}</style></head>"
            "<body><p><small>Preview ({})</small></p><h1>{}</h1>{}{}</body></html>",
            article.title,
            article.get_status_display(),
            article.title,
            cover,
            mark_safe(sanitize_html(article.content)),
        )
        return HttpResponse(page)

    @admin.display(description="preview")
    def preview_link(self, obj):
        if not obj or not obj.pk:
            return "Save the article first to enable the preview."
        url = reverse("admin:blog_article_preview", args=[obj.pk])
        return format_html('<a href="{}" target="_blank">Open preview</a>', url)

    # ---- bulk actions ----
    @admin.action(description="Publish selected articles now")
    def publish_selected(self, request, queryset):
        now = timezone.now()
        queryset.filter(published_at__isnull=True).update(published_at=now)
        count = queryset.update(status=Article.Status.PUBLISHED)
        self.message_user(request, f"{count} article(s) published.")

    @admin.action(description="Unpublish selected articles (back to draft)")
    def unpublish_selected(self, request, queryset):
        count = queryset.update(status=Article.Status.DRAFT)
        self.message_user(request, f"{count} article(s) moved to draft.")