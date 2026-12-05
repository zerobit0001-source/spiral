from django.contrib.auth import authenticate
from django.db import transaction
from drf_spectacular.utils import extend_schema
from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.exceptions import APIException
from rest_framework.generics import RetrieveUpdateAPIView
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView
from rest_framework_simplejwt.exceptions import TokenError
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.views import TokenRefreshView

from .models import Address, User
from .serializers import (
    AddressSerializer,
    LoginResponseSerializer,
    LoginSerializer,
    LogoutSerializer,
    OTPRequestResponseSerializer,
    OTPRequestSerializer,
    OTPVerifyResponseSerializer,
    OTPVerifySerializer,
    PasswordResetSerializer,
    SetPasswordSerializer,
    UserSerializer,
    set_default_address,
)
from .services.otp import OTPInvalid, get_or_create_user, request_otp, verify_otp
from .services.tokens import issue_tokens, revoke_all_refresh_tokens
from .throttles import PhoneRateThrottle
from .utils import get_client_ip


class InvalidCredentials(APIException):
    status_code = 401
    default_code = "invalid_credentials"
    default_detail = (
        "شماره موبایل یا رمز عبور نادرست است. "
        "در صورت نداشتن رمز، با کد تأیید وارد شوید."
    )


class OTPRequestView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "otp_request"

    @extend_schema(
        tags=["Authentication"],
        summary="Request an OTP code",
        request=OTPRequestSerializer,
        responses={200: OTPRequestResponseSerializer},
    )
    def post(self, request):
        serializer = OTPRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        info = request_otp(
            serializer.validated_data["phone_number"], ip=get_client_ip(request)
        )
        return Response({"detail": "OTP sent.", **info})


class OTPVerifyView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "otp_verify"

    @extend_schema(
        tags=["Authentication"],
        summary="Verify OTP: login or sign up",
        request=OTPVerifySerializer,
        responses={200: OTPVerifyResponseSerializer},
    )
    def post(self, request):
        serializer = OTPVerifySerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        phone = serializer.validated_data["phone_number"]
        verify_otp(phone, serializer.validated_data["code"])
        user, created = get_or_create_user(phone)
        return Response(
            {
                **issue_tokens(user),
                "is_new_user": created,
                "user": UserSerializer(user).data,
            }
        )


class LoginView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []
    throttle_classes = [ScopedRateThrottle, PhoneRateThrottle]
    throttle_scope = "login"

    @extend_schema(
        tags=["Authentication"],
        summary="Login with phone number and password",
        request=LoginSerializer,
        responses={200: LoginResponseSerializer},
    )
    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = authenticate(
            request=request,
            phone_number=serializer.validated_data["phone_number"],
            password=serializer.validated_data["password"],
        )
        if user is None:
            raise InvalidCredentials()
        return Response({**issue_tokens(user), "user": UserSerializer(user).data})


class PasswordResetView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "password_reset"

    @extend_schema(
        tags=["Authentication"],
        summary="Forgot password: set a new password using an OTP code",
        request=PasswordResetSerializer,
        responses={200: None},
    )
    def post(self, request):
        serializer = PasswordResetSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        phone = serializer.validated_data["phone_number"]
        verify_otp(phone, serializer.validated_data["code"])

        user = User.objects.filter(phone_number=phone).first()
        if user is None or not user.is_active:
            raise OTPInvalid("امکان تغییر رمز برای این شماره وجود ندارد.")

        with transaction.atomic():
            user.set_password(serializer.validated_data["new_password"])
            user.save(update_fields=["password"])
            revoke_all_refresh_tokens(user)
        return Response({"detail": "Password changed."})


@extend_schema(tags=["Authentication"], summary="Refresh the access token")
class TokenRefreshAPIView(TokenRefreshView):
    pass


class LogoutView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []

    @extend_schema(
        tags=["Authentication"],
        summary="Logout: blacklist the refresh token",
        request=LogoutSerializer,
        responses={204: None},
    )
    def post(self, request):
        serializer = LogoutSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        try:
            RefreshToken(serializer.validated_data["refresh"]).blacklist()
        except TokenError:
            return Response(
                {"detail": "توکن نامعتبر است."}, status=status.HTTP_400_BAD_REQUEST
            )
        return Response(status=status.HTTP_204_NO_CONTENT)


@extend_schema(tags=["Accounts"])
class MeView(RetrieveUpdateAPIView):
    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated]
    http_method_names = ["get", "patch", "head", "options"]

    def get_object(self):
        return self.request.user


class SetPasswordView(APIView):
    permission_classes = [IsAuthenticated]

    @extend_schema(
        tags=["Accounts"],
        summary="Set or change the password",
        description=(
            "If the user has no password yet, only new_password is required. "
            "Otherwise current_password is required as well."
        ),
        request=SetPasswordSerializer,
        responses={200: None},
    )
    def post(self, request):
        serializer = SetPasswordSerializer(
            data=request.data, context={"request": request}
        )
        serializer.is_valid(raise_exception=True)
        user = request.user
        user.set_password(serializer.validated_data["new_password"])
        user.save(update_fields=["password"])
        return Response({"detail": "Password saved."})


@extend_schema(tags=["Addresses"])
class AddressViewSet(viewsets.ModelViewSet):
    serializer_class = AddressSerializer
    permission_classes = [IsAuthenticated]
    pagination_class = None

    def get_queryset(self):
        return Address.objects.filter(user=self.request.user)

    @transaction.atomic
    def perform_destroy(self, instance):
        was_default = instance.is_default
        user = instance.user
        instance.delete()
        if was_default:
            next_address = (
                Address.objects.filter(user=user).order_by("-created_at").first()
            )
            if next_address:
                set_default_address(next_address)

    @extend_schema(summary="Mark an address as default", request=None)
    @action(detail=True, methods=["post"], url_path="set-default")
    def set_default(self, request, pk=None):
        address = self.get_object()
        with transaction.atomic():
            set_default_address(address)
        return Response(self.get_serializer(address).data)