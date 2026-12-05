from django.urls import path
from rest_framework.routers import SimpleRouter

from .views import (
    AddressViewSet,
    LoginView,
    LogoutView,
    MeView,
    OTPRequestView,
    OTPVerifyView,
    PasswordResetView,
    SetPasswordView,
    TokenRefreshAPIView,
)

router = SimpleRouter()
router.register("addresses", AddressViewSet, basename="address")

urlpatterns = [
    path("auth/otp/request/", OTPRequestView.as_view(), name="otp-request"),
    path("auth/otp/verify/", OTPVerifyView.as_view(), name="otp-verify"),
    path("auth/login/", LoginView.as_view(), name="login"),
    path("auth/password/reset/", PasswordResetView.as_view(), name="password-reset"),
    path("auth/token/refresh/", TokenRefreshAPIView.as_view(), name="token-refresh"),
    path("auth/logout/", LogoutView.as_view(), name="logout"),
    path("accounts/me/", MeView.as_view(), name="me"),
    path("accounts/me/password/", SetPasswordView.as_view(), name="set-password"),
] + router.urls