from django.urls import path

from .views import PaymentListView, PaymentStartView, zarinpal_callback

urlpatterns = [
    path("payments/start/", PaymentStartView.as_view(), name="payment-start"),
    path("payments/", PaymentListView.as_view(), name="payment-list"),
    path("payments/zarinpal/callback/", zarinpal_callback, name="zarinpal-callback"),
]