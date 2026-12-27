import ipaddress
from rest_framework.throttling import BaseThrottle
import re
from django.core.exceptions import ValidationError

_DIGIT_TABLE = {}
for _i in range(10):
    _DIGIT_TABLE[0x06F0 + _i] = str(_i)
    _DIGIT_TABLE[0x0660 + _i] = str(_i)


def normalize_digits(value) -> str:
    return str(value).translate(_DIGIT_TABLE)


def normalize_phone(value) -> str:
    """Convert common Iranian mobile formats to 09123456789."""
    v = normalize_digits(value).strip()
    v = re.sub(r"[\s\-()]", "", v)
    if v.startswith("+98"):
        v = "0" + v[3:]
    elif v.startswith("0098"):
        v = "0" + v[4:]
    elif v.startswith("98") and len(v) == 12:
        v = "0" + v[2:]
    elif v.startswith("9") and len(v) == 10:
        v = "0" + v
    if not re.fullmatch(r"09\d{9}", v):
        raise ValidationError("شماره موبایل معتبر نیست.")
    return v


# def get_client_ip(request):
#     return request.META.get("REMOTE_ADDR")

def get_client_ip(request):
    ident = BaseThrottle().get_ident(request)
    try:
        return str(ipaddress.ip_address(ident))
    except ValueError:
        return None