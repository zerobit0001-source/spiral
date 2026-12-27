from drf_spectacular.utils import extend_schema
from rest_framework.generics import ListAPIView
from rest_framework.permissions import AllowAny

from apps.shop_settings.models import ShopSettings

from .models import ShippingMethod
from .serializers import ShippingMethodSerializer


@extend_schema(tags=["Shipping"], summary="List active shipping methods with their cost")
class ShippingMethodListView(ListAPIView):
    serializer_class = ShippingMethodSerializer
    permission_classes = [AllowAny]
    authentication_classes = []
    pagination_class = None
    queryset = ShippingMethod.objects.filter(is_active=True)

    def get_serializer_context(self):
        context = super().get_serializer_context()
        context["shop_settings"] = ShopSettings.load()
        return context