from django.urls import path
from rest_framework.routers import SimpleRouter

from .views import (
    CartItemCreateView,
    CartItemDetailView,
    CartView,
    CheckoutView,
    OrderViewSet,
)

router = SimpleRouter()
router.register("orders", OrderViewSet, basename="order")

urlpatterns = [
    path("cart/", CartView.as_view(), name="cart"),
    path("cart/items/", CartItemCreateView.as_view(), name="cart-item-create"),
    path("cart/items/<int:pk>/", CartItemDetailView.as_view(), name="cart-item-detail"),
    path("orders/checkout/", CheckoutView.as_view(), name="checkout"),
] + router.urls