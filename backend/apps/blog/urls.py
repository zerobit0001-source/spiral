from rest_framework.routers import SimpleRouter

from .views import ArticleViewSet, AuthorViewSet, CategoryViewSet, TagViewSet

router = SimpleRouter()
router.register("blog/posts", ArticleViewSet, basename="blog-post")
router.register("blog/categories", CategoryViewSet, basename="blog-category")
router.register("blog/tags", TagViewSet, basename="blog-tag")
router.register("blog/authors", AuthorViewSet, basename="blog-author")

urlpatterns = router.urls