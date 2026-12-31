from datetime import timedelta

from django.test import TestCase
from django.utils import timezone
from rest_framework.test import APIClient

from .models import Article, Author, Category, Tag

BASE = "/api/v1/blog"


class BlogApiTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        now = timezone.now()
        cls.author = Author.objects.create(name="Team")
        cls.category = Category.objects.create(name="Brewing")
        Category.objects.create(name="Empty")  # no published articles -> hidden
        cls.tag = Tag.objects.create(name="Espresso")

        def make(title, **extra):
            data = {
                "excerpt": "Short text",
                "content": "<p>Body text</p>",
                "author": cls.author,
                "category": cls.category,
            }
            data.update(extra)
            return Article.objects.create(title=title, **data)

        published = Article.Status.PUBLISHED
        cls.published = make(
            "Published article",
            status=published,
            published_at=now - timedelta(days=1),
            content="<p>Hello</p><script>alert(1)</script>",
            is_featured=True,
        )
        cls.published.tags.add(cls.tag)
        cls.older = make(
            "Older espresso article", status=published, published_at=now - timedelta(days=5)
        )
        cls.draft = make("Draft article")
        cls.future = make(
            "Future article", status=published, published_at=now + timedelta(days=3)
        )

    def setUp(self):
        self.client = APIClient()

    def test_list_returns_only_published_newest_first(self):
        response = self.client.get(f"{BASE}/posts/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["count"], 2)
        slugs = [item["slug"] for item in response.json()["results"]]
        self.assertEqual(slugs, [self.published.slug, self.older.slug])

    def test_draft_and_future_are_hidden_like_missing_articles(self):
        missing = self.client.get(f"{BASE}/posts/does-not-exist/")
        for article in (self.draft, self.future):
            response = self.client.get(f"{BASE}/posts/{article.slug}/")
            self.assertEqual(response.status_code, 404)
            self.assertEqual(response.json(), missing.json())

    def test_detail_is_sanitized_and_has_seo_and_related(self):
        response = self.client.get(f"{BASE}/posts/{self.published.slug}/")
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertNotIn("<script", data["content"])
        self.assertIn("Hello", data["content"])
        self.assertEqual(data["seo"]["title"], "Published article")
        related = [item["slug"] for item in data["related_articles"]]
        self.assertEqual(related, [self.older.slug])  # not itself, no draft/future

    def test_reading_time_is_calculated(self):
        self.assertGreaterEqual(self.published.reading_time, 1)

    def test_only_categories_and_tags_with_published_articles(self):
        categories = self.client.get(f"{BASE}/categories/").json()
        self.assertEqual([c["name"] for c in categories], ["Brewing"])
        self.assertEqual(categories[0]["article_count"], 2)
        tags = self.client.get(f"{BASE}/tags/").json()
        self.assertEqual([t["name"] for t in tags], ["Espresso"])

    def test_filters_and_search(self):
        def slugs(query):
            results = self.client.get(f"{BASE}/posts/?{query}").json()["results"]
            return [item["slug"] for item in results]

        self.assertEqual(slugs("featured=true"), [self.published.slug])
        self.assertEqual(slugs("tag=espresso"), [self.published.slug])
        self.assertEqual(slugs("category=brewing"), [self.published.slug, self.older.slug])
        self.assertEqual(slugs("search=espresso"), [self.older.slug])
        self.assertEqual(slugs("ordering=published_at"), [self.older.slug, self.published.slug])

    def test_invalid_query_parameters_return_400(self):
        self.assertEqual(self.client.get(f"{BASE}/posts/?ordering=bad").status_code, 400)
        self.assertEqual(self.client.get(f"{BASE}/posts/?featured=maybe").status_code, 400)

    def test_page_size_is_applied(self):
        data = self.client.get(f"{BASE}/posts/?page_size=1").json()
        self.assertEqual(len(data["results"]), 1)
        self.assertIsNotNone(data["next"])

    def test_public_api_is_read_only(self):
        response = self.client.post(f"{BASE}/posts/", {"title": "x"}, format="json")
        self.assertEqual(response.status_code, 405)

    def test_author_exposes_only_public_fields(self):
        data = self.client.get(f"{BASE}/authors/{self.author.slug}/").json()
        self.assertEqual(
            set(data), {"id", "name", "slug", "avatar", "bio", "article_count"}
        )