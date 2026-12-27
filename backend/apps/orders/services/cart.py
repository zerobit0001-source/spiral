from collections import defaultdict

from django.db import transaction
from django.db.models import Prefetch
from rest_framework.exceptions import ValidationError

from apps.catalog.models import Product, ProductGrind, ProductWeight
from apps.orders.models import Cart, CartItem
from apps.shop_settings.models import ShopSettings

ISSUE_MESSAGES = {
    "product_unavailable": "«{name}» در حال حاضر قابل سفارش نیست.",
    "weight_unavailable": "وزن انتخاب‌شده برای «{name}» دیگر موجود نیست.",
    "grind_unavailable": "نوع آسیاب انتخاب‌شده برای «{name}» دیگر موجود نیست.",
    "grind_required": "برای «{name}» باید نوع آسیاب انتخاب شود.",
    "out_of_stock": "موجودی «{name}» کافی نیست.",
}


def issue_message(item, issue: str) -> str:
    return ISSUE_MESSAGES[issue].format(name=item.product.name)


def get_or_create_cart(user) -> Cart:
    cart, _ = Cart.objects.get_or_create(user=user)
    return cart


def load_cart_items(cart) -> list:
    return list(
        cart.items.select_related(
            "product", "product__category", "weight", "grind"
        )
        .prefetch_related(
            Prefetch(
                "product__grinds",
                queryset=ProductGrind.objects.filter(is_active=True),
                to_attr="active_grinds",
            ),
            "product__images",
        )
        .order_by("id")
    )


def resolve_variant(product_id, weight_id, grind_id):
    """Validate a (product, weight, grind) combination and return the objects."""
    product = Product.objects.filter(
        id=product_id, is_active=True, category__is_active=True, base_price__gt=0
    ).first()
    if product is None:
        raise ValidationError({"product_id": "این محصول در دسترس نیست."})

    weight = ProductWeight.objects.filter(
        id=weight_id, product=product, is_active=True
    ).first()
    if weight is None:
        raise ValidationError(
            {"weight_id": "وزن انتخاب‌شده برای این محصول معتبر نیست."}
        )

    grind = None
    if product.grinds.filter(is_active=True).exists():
        if not grind_id:
            raise ValidationError({"grind_id": "انتخاب نوع آسیاب الزامی است."})
        grind = ProductGrind.objects.filter(
            id=grind_id, product=product, is_active=True
        ).first()
        if grind is None:
            raise ValidationError(
                {"grind_id": "نوع آسیاب انتخاب‌شده برای این محصول معتبر نیست."}
            )
    elif grind_id:
        raise ValidationError({"grind_id": "این محصول گزینه آسیاب ندارد."})

    return product, weight, grind


def item_issue(item, grams_by_product: dict, stock_by_product: dict):
    """Return an issue code for a cart item, or None when it can be ordered."""
    product = item.product
    if not product.is_active or not product.category.is_active or product.base_price <= 0:
        return "product_unavailable"
    if not item.weight.is_active:
        return "weight_unavailable"
    if item.grind is not None and not item.grind.is_active:
        return "grind_unavailable"
    if item.grind is None and product.active_grinds:
        return "grind_required"
    if grams_by_product[product.id] > stock_by_product[product.id]:
        return "out_of_stock"
    return None


def grams_by_product(items) -> dict:
    totals = defaultdict(int)
    for item in items:
        totals[item.product_id] += item.weight.grams * item.quantity
    return totals


def _check_stock(cart, product, extra_grams, exclude_item_id=None):
    others = cart.items.filter(product=product).select_related("weight")
    if exclude_item_id:
        others = others.exclude(id=exclude_item_id)
    in_cart = sum(i.weight.grams * i.quantity for i in others)
    if in_cart + extra_grams > product.stock_grams:
        raise ValidationError({"quantity": "موجودی این محصول کافی نیست."})


def _check_max_quantity(quantity):
    max_quantity = ShopSettings.load().max_quantity_per_item
    if quantity > max_quantity:
        raise ValidationError(
            {"quantity": f"حداکثر تعداد مجاز برای هر آیتم {max_quantity} است."}
        )


@transaction.atomic
def add_item(user, product_id, weight_id, grind_id, quantity):
    product, weight, grind = resolve_variant(product_id, weight_id, grind_id)
    cart = get_or_create_cart(user)
    existing = (
        CartItem.objects.select_for_update()
        .filter(cart=cart, product=product, weight=weight, grind=grind)
        .first()
    )
    new_quantity = (existing.quantity if existing else 0) + quantity
    _check_max_quantity(new_quantity)
    _check_stock(
        cart,
        product,
        weight.grams * new_quantity,
        exclude_item_id=existing.id if existing else None,
    )
    if existing:
        existing.quantity = new_quantity
        existing.save(update_fields=["quantity", "updated_at"])
        return existing
    return CartItem.objects.create(
        cart=cart, product=product, weight=weight, grind=grind, quantity=quantity
    )


@transaction.atomic
def update_item_quantity(item, quantity):
    product, weight, _grind = resolve_variant(
        item.product_id, item.weight_id, item.grind_id
    )
    _check_max_quantity(quantity)
    _check_stock(item.cart, product, weight.grams * quantity, exclude_item_id=item.id)
    item.quantity = quantity
    item.save(update_fields=["quantity", "updated_at"])
    return item


def _primary_image(product, request):
    images = list(product.images.all())
    if not images:
        return None
    url = images[0].image.url
    return request.build_absolute_uri(url) if request else url


def build_cart_payload(cart, request=None) -> dict:
    items = load_cart_items(cart) if cart else []
    grams = grams_by_product(items)
    stock = {item.product_id: item.product.stock_grams for item in items}

    rows = []
    subtotal = 0
    has_issues = False
    for item in items:
        issue = item_issue(item, grams, stock)
        unit_price = item.product.price_for(item.weight.grams)
        line_total = unit_price * item.quantity
        subtotal += line_total
        has_issues = has_issues or issue is not None
        rows.append(
            {
                "id": item.id,
                "product": {
                    "id": item.product_id,
                    "name": item.product.name,
                    "slug": item.product.slug,
                    "image": _primary_image(item.product, request),
                },
                "weight": {"id": item.weight_id, "grams": item.weight.grams},
                "grind": (
                    {"id": item.grind_id, "name": item.grind.name}
                    if item.grind
                    else None
                ),
                "quantity": item.quantity,
                "unit_price": unit_price,
                "line_total": line_total,
                "is_available": issue is None,
                "issue": issue,
            }
        )
    return {
        "items": rows,
        "total_quantity": sum(item.quantity for item in items),
        "subtotal": subtotal,
        "has_issues": has_issues,
    }