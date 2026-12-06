from django.conf import settings

BASE_WEIGHT_GRAMS = 1000


def _round_half_up(numerator: int, denominator: int) -> int:
    return (2 * numerator + denominator) // (2 * denominator)


def calculate_price(base_price: int, packaging_cost: int, weight_grams: int) -> int:
    if weight_grams == BASE_WEIGHT_GRAMS:
        return base_price
    unit = max(int(settings.PRICE_ROUNDING_UNIT), 1)
    total = (base_price + packaging_cost) * weight_grams
    return _round_half_up(total, BASE_WEIGHT_GRAMS * unit) * unit