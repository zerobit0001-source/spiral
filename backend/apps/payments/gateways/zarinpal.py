import logging

import requests
from django.conf import settings

logger = logging.getLogger("apps.payments")

REQUEST_TIMEOUT_SECONDS = 15
SUCCESS_CODE = 100
ALREADY_VERIFIED_CODE = 101


class ZarinpalError(Exception):
    def __init__(self, message, code=None, retryable=False):
        super().__init__(message)
        self.message = message
        self.code = code
        # True for transient problems (network, HTTP 5xx, invalid response body).
        self.retryable = retryable


def _host() -> str:
    if settings.ZARINPAL_SANDBOX:
        return "https://sandbox.zarinpal.com"
    return "https://payment.zarinpal.com"


def start_pay_url(authority: str) -> str:
    return f"{_host()}/pg/StartPay/{authority}"


def _post(endpoint: str, body: dict) -> dict:
    url = f"{_host()}/pg/v4/payment/{endpoint}.json"
    try:
        response = requests.post(
            url,
            json=body,
            headers={"Accept": "application/json", "Content-Type": "application/json"},
            timeout=REQUEST_TIMEOUT_SECONDS,
        )
    except requests.RequestException as exc:
        logger.error("Zarinpal %s request failed: %s", endpoint, exc.__class__.__name__)
        raise ZarinpalError("Gateway unreachable.", retryable=True) from exc

    if response.status_code >= 500:
        logger.error("Zarinpal %s returned HTTP %s", endpoint, response.status_code)
        raise ZarinpalError(f"Gateway HTTP {response.status_code}.", retryable=True)

    try:
        payload = response.json()
    except ValueError as exc:
        logger.error("Zarinpal %s returned a non-JSON body", endpoint)
        raise ZarinpalError("Invalid gateway response.", retryable=True) from exc

    if not isinstance(payload, dict):
        raise ZarinpalError("Invalid gateway response.", retryable=True)
    return payload


def _extract_error(payload: dict):
    """Return (code, message) from either the `errors` or the `data` part of a response."""
    errors = payload.get("errors")
    if isinstance(errors, dict) and errors.get("code") is not None:
        return errors.get("code"), str(errors.get("message", ""))
    if isinstance(errors, list) and errors and isinstance(errors[0], dict):
        return errors[0].get("code"), str(errors[0].get("message", ""))
    data = payload.get("data")
    if isinstance(data, dict) and data.get("code") is not None:
        return data.get("code"), str(data.get("message", ""))
    return None, "Unknown gateway error."


def request_payment(amount_toman, callback_url, description, mobile=None, order_number=None) -> str:
    """Create a payment session and return its `authority`."""
    metadata = {}
    if mobile:
        metadata["mobile"] = mobile
    if order_number:
        metadata["order_id"] = order_number

    body = {
        "merchant_id": settings.ZARINPAL_MERCHANT_ID,
        "amount": amount_toman * 10,  # the gateway expects Rial by default
        "callback_url": callback_url,
        "description": description,
    }
    if metadata:
        body["metadata"] = metadata

    payload = _post("request", body)
    data = payload.get("data")
    if isinstance(data, dict) and data.get("code") == SUCCESS_CODE and data.get("authority"):
        return str(data["authority"])

    code, message = _extract_error(payload)
    logger.error("Zarinpal request rejected: code=%s message=%s", code, message)
    raise ZarinpalError(message, code=code)


def verify_payment(authority: str, amount_toman: int) -> dict:
    """Verify a payment. Returns code/ref_id/card_pan/fee for codes 100 and 101."""
    body = {
        "merchant_id": settings.ZARINPAL_MERCHANT_ID,
        "amount": amount_toman * 10,  # Rial, same unit as in the request
        "authority": authority,
    }
    payload = _post("verify", body)
    data = payload.get("data")
    if isinstance(data, dict) and data.get("code") in (SUCCESS_CODE, ALREADY_VERIFIED_CODE):
        return {
            "code": data["code"],
            "ref_id": data.get("ref_id"),
            "card_pan": data.get("card_pan") or "",
            "fee": data.get("fee"),
        }

    code, message = _extract_error(payload)
    logger.error("Zarinpal verify rejected: code=%s message=%s", code, message)
    raise ZarinpalError(message, code=code)