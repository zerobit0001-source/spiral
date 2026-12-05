from django.core.exceptions import ValidationError
from rest_framework.throttling import SimpleRateThrottle

from .utils import normalize_phone


class PhoneRateThrottle(SimpleRateThrottle):
    scope = "login_phone"

    def get_cache_key(self, request, view):
        data = request.data
        raw = data.get("phone_number") if hasattr(data, "get") else None
        if not raw:
            return None
        try:
            phone = normalize_phone(raw)
        except ValidationError:
            return None
        return self.cache_format % {"scope": self.scope, "ident": phone}