import secrets
from collections import defaultdict

from django.db import transaction
from django.utils import timezone
from rest_framework.exceptions import ValidationError

from apps.accounts.models import Address
from apps.catalog.models import Product
from apps.orders.models import Cart, Order, OrderItem
from apps.shipping.models import ShippingMethod
from apps.shop_settings.models import ShopSettings

from .cart import grams_by_product, issue_message, item_issue, load_cart_items


def _generate_order_number() -> str:
    for _ in range(10):
        number = f"SC{timezone.now():%y%m%d}{secrets.randbelow(10**5):05d}"
        if not Order.objects.filter(number=number).exists():
            return number
    raise RuntimeError("Could not generate a unique order number.")


@transaction.atomic
def create_order_from_cart(user, address_id, shipping_method_id, note="") -> Order:
    address = Address.objects.filter(id=address_id, user=user).first()
    if address is None:
        raise ValidationError({"address_id": "آدرس انتخاب‌شده معتبر نیست."})

    method = ShippingMethod.objects.filter(id=shipping_method_id, is_active=True).first()
    if method is None:
        raise ValidationError({"shipping_method_id": "روش ارسال انتخاب‌شده معتبر نیست."})

    # Lock the cart so a double submit cannot create two orders.
    cart = Cart.objects.select_for_update().filter(user=user).first()
    if cart is None:
        raise ValidationError({"cart": "سبد خرید خالی است."})

    product_ids = sorted(cart.items.values_list("product_id", flat=True).distinct())
    if not product_ids:
        raise ValidationError({"cart": "سبد خرید خالی است."})

    # Lock products in a stable order (avoids deadlocks), then read fresh state.
    locked = {
        product.id: product
        for product in Product.objects.select_for_update()
        .filter(id__in=product_ids)
        .order_by("id")
    }
    items = load_cart_items(cart)
    grams = grams_by_product(items)
    stock = {pid: product.stock_grams for pid, product in locked.items()}

    problems = []
    for item in items:
        issue = item_issue(item, grams, stock)
        if issue:
            problems.append(issue_message(item, issue))
    if problems:
        raise ValidationError({"cart": problems})

    shipping_cost = method.get_cost(ShopSettings.load())

    lines = []
    products_subtotal = 0
    for item in items:
        product = locked[item.product_id]
        unit_price = product.price_for(item.weight.grams)
        line_total = unit_price * item.quantity
        products_subtotal += line_total
        lines.append((item, product, unit_price, line_total))

    order = Order.objects.create(
        number=_generate_order_number(),
        user=user,
        recipient_name=address.recipient_name,
        recipient_phone=address.recipient_phone,
        province=address.province,
        city=address.city,
        address_line=address.address_line,
        postal_code=address.postal_code,
        shipping_method=method,
        shipping_method_name=method.name,
        shipping_cost=shipping_cost,
        products_subtotal=products_subtotal,
        final_amount=products_subtotal + shipping_cost,
        note=note,
    )
    OrderItem.objects.bulk_create(
        [
            OrderItem(
                order=order,
                product=product,
                product_name=product.name,
                weight_grams=item.weight.grams,
                grind_name=item.grind.name if item.grind else "",
                unit_price=unit_price,
                quantity=item.quantity,
                line_total=line_total,
            )
            for item, product, unit_price, line_total in lines
        ]
    )

    # Reserve stock.
    for pid, total in grams.items():
        product = locked[pid]
        product.stock_grams -= total
        product.save(update_fields=["stock_grams"])

    cart.items.all().delete()
    return order


@transaction.atomic
def cancel_pending_order(order_id) -> bool:
    order = Order.objects.select_for_update().filter(pk=order_id).first()
    if order is None or order.status != Order.Status.PENDING_PAYMENT:
        return False

    returned = defaultdict(int)
    for item in order.items.all():
        returned[item.product_id] += item.weight_grams * item.quantity

    products = (
        Product.objects.select_for_update()
        .filter(id__in=returned.keys())
        .order_by("id")
    )
    for product in products:
        product.stock_grams += returned[product.id]
        product.save(update_fields=["stock_grams"])

    order.status = Order.Status.CANCELLED
    order.save(update_fields=["status", "updated_at"])
    return True