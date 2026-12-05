import logging

import requests
from django.conf import settings

logger = logging.getLogger("apps.accounts")

SMSIR_VERIFY_URL = "https://api.sms.ir/v1/send/verify"


class SMSDeliveryError(Exception):
    pass


def send_otp_sms(phone_number: str, code: str) -> None:
    backend = settings.SMS_BACKEND
    if backend == "console":
        logger.info("[DEV SMS] OTP for %s is %s", phone_number, code)
        return
    if backend == "smsir":
        _send_via_smsir(phone_number, code)
        return
    raise SMSDeliveryError(f"Unknown SMS_BACKEND: {backend}")


def _send_via_smsir(phone_number: str, code: str) -> None:
    api_key = settings.SMSIR_API_KEY
    template_id = settings.SMSIR_TEMPLATE_ID
    if not api_key or not template_id:
        raise SMSDeliveryError("SMS.ir is not configured.")

    payload = {
        "mobile": phone_number,
        "templateId": int(template_id),
        "parameters": [{"name": settings.SMSIR_OTP_PARAMETER_NAME, "value": code}],
    }
    headers = {
        "x-api-key": api_key,
        "Accept": "application/json",
        "Content-Type": "application/json",
    }
    try:
        response = requests.post(
            SMSIR_VERIFY_URL, json=payload, headers=headers, timeout=10
        )
    except requests.RequestException as exc:
        logger.error("SMS.ir request failed: %s", exc.__class__.__name__)
        raise SMSDeliveryError("SMS.ir request failed.") from exc

    if response.status_code != 200:
        logger.error("SMS.ir HTTP %s: %s", response.status_code, response.text[:300])
        raise SMSDeliveryError("SMS.ir returned an error status.")

    try:
        data = response.json()
    except ValueError as exc:
        raise SMSDeliveryError("SMS.ir returned invalid JSON.") from exc

    if data.get("status") != 1:
        logger.error("SMS.ir rejected request: %s", str(data)[:300])
        raise SMSDeliveryError("SMS.ir rejected the request.")