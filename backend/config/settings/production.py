# from .base import *  # noqa: F401,F403
# 
# DEBUG = False
# 
# 
# DATABASES = {
#     "default": {
#         "ENGINE": "django.db.backends.postgresql",
#         "NAME": env("POSTGRES_DB"),  # noqa: F405
#         "USER": env("POSTGRES_USER"),  # noqa: F405
#         "PASSWORD": env("POSTGRES_PASSWORD"),  # noqa: F405
#         "HOST": env("POSTGRES_HOST", default="db"),  # noqa: F405
#         "PORT": env("POSTGRES_PORT", default="5432"),  # noqa: F405
#         "CONN_MAX_AGE": env.int("DB_CONN_MAX_AGE", default=60),  # noqa: F405
#     }
# }
# 
# 
# SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")
# USE_X_FORWARDED_HOST = True
# 
# _use_https = env.bool("DJANGO_USE_HTTPS", default=True)  # noqa: F405
# SECURE_SSL_REDIRECT = _use_https
# SESSION_COOKIE_SECURE = _use_https
# CSRF_COOKIE_SECURE = _use_https
# SECURE_HSTS_SECONDS = 31536000 if _use_https else 0
# SECURE_HSTS_INCLUDE_SUBDOMAINS = _use_https
# SECURE_HSTS_PRELOAD = _use_https
# SECURE_CONTENT_TYPE_NOSNIFF = True
# SECURE_REFERRER_POLICY = "same-origin"
# X_FRAME_OPTIONS = "DENY"
# SECURE_REDIRECT_EXEMPT = [r"^api/v1/health/$"]
# 
# 
# SMS_BACKEND = env("SMS_BACKEND", default="smsir")  # noqa: F405


from .base import *  # noqa: F401,F403

DEBUG = False

# The container healthcheck calls http://localhost:8000 inside the container.
ALLOWED_HOSTS = sorted(set(ALLOWED_HOSTS) | {"localhost"})  # noqa: F405

DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.postgresql",
        "NAME": env("POSTGRES_DB"),  # noqa: F405
        "USER": env("POSTGRES_USER"),  # noqa: F405
        "PASSWORD": env("POSTGRES_PASSWORD"),  # noqa: F405
        "HOST": env("POSTGRES_HOST", default="db"),  # noqa: F405
        "PORT": env("POSTGRES_PORT", default="5432"),  # noqa: F405
        "CONN_MAX_AGE": env.int("DB_CONN_MAX_AGE", default=60),  # noqa: F405
    }
}

# Shared cache so rate limits are exact across all gunicorn workers.
# The table is created at startup with `manage.py createcachetable`.
CACHES = {
    "default": {
        "BACKEND": "django.core.cache.backends.db.DatabaseCache",
        "LOCATION": "django_cache_table",
    }
}

# Behind Nginx (and optionally a CDN) that terminates TLS.
SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")
USE_X_FORWARDED_HOST = True

_use_https = env.bool("DJANGO_USE_HTTPS", default=True)  # noqa: F405
SECURE_SSL_REDIRECT = _use_https
SESSION_COOKIE_SECURE = _use_https
CSRF_COOKIE_SECURE = _use_https
SECURE_HSTS_SECONDS = 31536000 if _use_https else 0
SECURE_HSTS_INCLUDE_SUBDOMAINS = _use_https
SECURE_HSTS_PRELOAD = _use_https
SECURE_CONTENT_TYPE_NOSNIFF = True
SECURE_REFERRER_POLICY = "same-origin"
X_FRAME_OPTIONS = "DENY"
# The health check must work over plain HTTP inside the Docker network.
SECURE_REDIRECT_EXEMPT = [r"^api/v1/health/$"]

# Number of proxies in front of Django (Nginx only = 1, CDN + Nginx = 2).
# Used by DRF throttling and by get_client_ip() to find the real client IP.
REST_FRAMEWORK["NUM_PROXIES"] = env.int("NUM_PROXIES", default=1)  # noqa: F405

SMS_BACKEND = env("SMS_BACKEND", default="smsir")  # noqa: F405