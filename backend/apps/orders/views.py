from datetime import timedelta
from django.apps import apps
from django.conf import settings
from django.utils import timezone
from drf_spectacular.utils import extend_schema
from rest_framework import status
from rest_framework.decorators import action
from rest_framework.exceptions import NotFound, ValidationError
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.viewsets import ReadOnlyModelViewSet

from .models import CartItem, Order
from .serializers import (
    CartItemCreateSerializer,
    CartItemUpdateSerializer,
    CartOutSerializer,
    CheckoutSerializer,
    OrderDetailSerializer,
    OrderListSerializer,
)
from .services import cart as cart_service
from .services.checkout import cancel_pending_order, create_order_from_cart


class CartView(APIView):
    permission_classes = [IsAuthenticated]

    @extend_schema(tags=["Cart"], summary="Get my cart", responses={200: CartOutSerializer})
    def get(self, request):
        cart = cart_service.get_or_create_cart(request.user)
        return Response(cart_service.build_cart_payload(cart, request))

    @extend_schema(tags=["Cart"], summary="Remove all items from my cart", responses={200: CartOutSerializer})
    def delete(self, request):
        cart = cart_service.get_or_create_cart(request.user)
        cart.items.all().delete()
        return Response(cart_service.build_cart_payload(cart, request))


class CartItemCreateView(APIView):
    permission_classes = [IsAuthenticated]

    @extend_schema(
        tags=["Cart"],
        summary="Add an item to the cart",
        request=CartItemCreateSerializer,
        responses={201: CartOutSerializer},
    )
    def post(self, request):
        serializer = CartItemCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data
        cart_service.add_item(
            request.user,
            data["product_id"],
            data["weight_id"],
            data.get("grind_id"),
            data["quantity"],
        )
        cart = cart_service.get_or_create_cart(request.user)
        return Response(
            cart_service.build_cart_payload(cart, request), status=status.HTTP_201_CREATED
        )


class CartItemDetailView(APIView):
    permission_classes = [IsAuthenticated]

    def _get_item(self, request, pk):
        item = (
            CartItem.objects.filter(pk=pk, cart__user=request.user)
            .select_related("cart")
            .first()
        )
        if item is None:
            raise NotFound("آیتم سبد خرید پیدا نشد.")
        return item

    @extend_schema(
        tags=["Cart"],
        summary="Change the quantity of a cart item",
        request=CartItemUpdateSerializer,
        responses={200: CartOutSerializer},
    )
    def patch(self, request, pk):
        item = self._get_item(request, pk)
        serializer = CartItemUpdateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        cart_service.update_item_quantity(item, serializer.validated_data["quantity"])
        return Response(cart_service.build_cart_payload(item.cart, request))

    @extend_schema(
        tags=["Cart"], summary="Remove a cart item", responses={200: CartOutSerializer}
    )
    def delete(self, request, pk):
        item = self._get_item(request, pk)
        cart = item.cart
        item.delete()
        return Response(cart_service.build_cart_payload(cart, request))


class CheckoutView(APIView):
    permission_classes = [IsAuthenticated]

    @extend_schema(
        tags=["Orders"],
        summary="Create an order from the cart",
        request=CheckoutSerializer,
        responses={201: OrderDetailSerializer},
    )
    def post(self, request):
        serializer = CheckoutSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data
        order = create_order_from_cart(
            request.user,
            data["address_id"],
            data["shipping_method_id"],
            data.get("note", ""),
        )
        return Response(
            OrderDetailSerializer(order).data, status=status.HTTP_201_CREATED
        )


@extend_schema(tags=["Orders"])
class OrderViewSet(ReadOnlyModelViewSet):
    permission_classes = [IsAuthenticated]
    lookup_field = "number"

    def get_queryset(self):
        return Order.objects.filter(user=self.request.user).prefetch_related("items")

    def get_serializer_class(self):
        if self.action == "list":
            return OrderListSerializer
        return OrderDetailSerializer

    @extend_schema(summary="Cancel an unpaid order", request=None, responses={200: OrderDetailSerializer})
    @action(detail=True, methods=["post"], url_path="cancel")
    def cancel(self, request, number=None):
        order = self.get_object()

        Payment = apps.get_model("payments", "Payment")
        window = timedelta(minutes=settings.PAYMENT_GATEWAY_TIMEOUT_MINUTES)
        if Payment.objects.filter(
            order=order, status="pending", created_at__gte=timezone.now() - window
        ).exists():
            raise ValidationError(
                "پرداخت این سفارش در حال انجام است. چند دقیقه بعد دوباره تلاش کنید."
            )

        if not cancel_pending_order(order.pk):
            raise ValidationError("فقط سفارش‌های در انتظار پرداخت قابل لغو هستند.")
        order.refresh_from_db()
        return Response(OrderDetailSerializer(order).data)