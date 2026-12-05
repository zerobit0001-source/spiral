from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as DjangoUserAdmin
from django.contrib.auth.forms import BaseUserCreationForm
from django.contrib.auth.forms import UserChangeForm as DjangoUserChangeForm

from .models import Address, OTPRequest, User


class UserCreationForm(BaseUserCreationForm):
    class Meta:
        model = User
        fields = ("phone_number",)


class UserChangeForm(DjangoUserChangeForm):
    class Meta:
        model = User
        fields = "__all__"


@admin.register(User)
class UserAdmin(DjangoUserAdmin):
    add_form = UserCreationForm
    form = UserChangeForm
    ordering = ("-date_joined",)
    list_display = ("phone_number", "first_name", "last_name", "is_active", "is_staff", "date_joined")
    list_filter = ("is_active", "is_staff", "is_superuser")
    search_fields = ("phone_number", "first_name", "last_name", "email")
    fieldsets = (
        (None, {"fields": ("phone_number", "password")}),
        ("Personal info", {"fields": ("first_name", "last_name", "email")}),
        ("Permissions", {"fields": ("is_active", "is_staff", "is_superuser", "groups", "user_permissions")}),
        ("Dates", {"fields": ("last_login", "date_joined")}),
    )
    add_fieldsets = (
        (None, {"classes": ("wide",), "fields": ("phone_number", "password1", "password2")}),
    )


@admin.register(Address)
class AddressAdmin(admin.ModelAdmin):
    list_display = ("title", "user", "recipient_name", "city", "is_default", "created_at")
    list_filter = ("province", "is_default")
    search_fields = ("user__phone_number", "recipient_name", "recipient_phone", "postal_code")
    raw_id_fields = ("user",)


@admin.register(OTPRequest)
class OTPRequestAdmin(admin.ModelAdmin):
    list_display = ("phone_number", "created_at", "expires_at", "attempts", "is_used", "ip_address")
    search_fields = ("phone_number",)
    readonly_fields = [f.name for f in OTPRequest._meta.fields]

    def has_add_permission(self, request):
        return False