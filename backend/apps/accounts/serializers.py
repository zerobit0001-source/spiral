from django.conf import settings
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError as DjangoValidationError
from django.db import transaction
from rest_framework import serializers

from .models import Address, User
from .utils import normalize_digits, normalize_phone


def _clean_phone(value):
    try:
        return normalize_phone(value)
    except DjangoValidationError as exc:
        raise serializers.ValidationError(exc.messages[0])


def _clean_code(value):
    value = normalize_digits(value).strip()
    if not value.isdigit() or len(value) != settings.OTP_LENGTH:
        raise serializers.ValidationError("کد تأیید معتبر نیست.")
    return value


def _validate_new_password(value, user=None):
    try:
        validate_password(value, user=user)
    except DjangoValidationError as exc:
        raise serializers.ValidationError(list(exc.messages))
    return value


# ------------------------------------------------------------------ users
class UserSerializer(serializers.ModelSerializer):
    has_password = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ["id", "phone_number", "first_name", "last_name", "email", "has_password"]
        read_only_fields = ["id", "phone_number", "has_password"]

    def get_has_password(self, obj) -> bool:
        return obj.has_usable_password()


# ------------------------------------------------------------------- OTP
class OTPRequestSerializer(serializers.Serializer):
    phone_number = serializers.CharField(max_length=20)

    def validate_phone_number(self, value):
        return _clean_phone(value)


class OTPRequestResponseSerializer(serializers.Serializer):
    detail = serializers.CharField()
    expires_in = serializers.IntegerField()
    resend_after = serializers.IntegerField()


class OTPVerifySerializer(serializers.Serializer):
    phone_number = serializers.CharField(max_length=20)
    code = serializers.CharField(max_length=10)

    def validate_phone_number(self, value):
        return _clean_phone(value)

    def validate_code(self, value):
        return _clean_code(value)


class OTPVerifyResponseSerializer(serializers.Serializer):
    access = serializers.CharField()
    refresh = serializers.CharField()
    is_new_user = serializers.BooleanField()
    user = UserSerializer()


# -------------------------------------------------------- password / auth
class LoginSerializer(serializers.Serializer):
    phone_number = serializers.CharField(max_length=20)
    password = serializers.CharField(
        write_only=True, trim_whitespace=False, max_length=128
    )

    def validate_phone_number(self, value):
        return _clean_phone(value)


class LoginResponseSerializer(serializers.Serializer):
    access = serializers.CharField()
    refresh = serializers.CharField()
    user = UserSerializer()


class LogoutSerializer(serializers.Serializer):
    refresh = serializers.CharField()


class SetPasswordSerializer(serializers.Serializer):
    current_password = serializers.CharField(
        required=False, allow_blank=True, write_only=True, trim_whitespace=False
    )
    new_password = serializers.CharField(
        write_only=True, trim_whitespace=False, max_length=128
    )

    def validate(self, attrs):
        user = self.context["request"].user
        if user.has_usable_password():
            current = attrs.get("current_password")
            if not current or not user.check_password(current):
                raise serializers.ValidationError(
                    {"current_password": "رمز عبور فعلی نادرست است."}
                )
        try:
            _validate_new_password(attrs["new_password"], user=user)
        except serializers.ValidationError as exc:
            raise serializers.ValidationError({"new_password": exc.detail})
        return attrs


class PasswordResetSerializer(serializers.Serializer):
    phone_number = serializers.CharField(max_length=20)
    code = serializers.CharField(max_length=10)
    new_password = serializers.CharField(
        write_only=True, trim_whitespace=False, max_length=128
    )

    def validate_phone_number(self, value):
        return _clean_phone(value)

    def validate_code(self, value):
        return _clean_code(value)

    def validate_new_password(self, value):
        return _validate_new_password(value)


# -------------------------------------------------------------- addresses
def set_default_address(address: Address) -> None:
    Address.objects.filter(user=address.user, is_default=True).exclude(
        pk=address.pk
    ).update(is_default=False)
    if not address.is_default:
        address.is_default = True
        address.save(update_fields=["is_default", "updated_at"])


class AddressSerializer(serializers.ModelSerializer):
    class Meta:
        model = Address
        fields = [
            "id",
            "title",
            "recipient_name",
            "recipient_phone",
            "province",
            "city",
            "address_line",
            "postal_code",
            "is_default",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "created_at", "updated_at"]

    def validate_recipient_phone(self, value):
        return _clean_phone(value)

    def validate_postal_code(self, value):
        return normalize_digits(value).strip()

    @transaction.atomic
    def create(self, validated_data):
        user = self.context["request"].user
        make_default = validated_data.pop("is_default", False)
        is_first = not user.addresses.exists()
        address = Address.objects.create(user=user, is_default=False, **validated_data)
        if make_default or is_first:
            set_default_address(address)
        return address

    @transaction.atomic
    def update(self, instance, validated_data):
        make_default = validated_data.pop("is_default", None)
        instance = super().update(instance, validated_data)
        if make_default is True:
            set_default_address(instance)
        # is_default=False on the current default address is ignored:
        # to change the default, mark another address as default instead.
        return instance