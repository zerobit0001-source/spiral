from django.utils.text import slugify


def generate_unique_slug(model, value, instance_pk=None, max_length=160):
    base = slugify(value, allow_unicode=True) or "item"
    slug = base[:max_length]
    queryset = model.objects.all()
    if instance_pk:
        queryset = queryset.exclude(pk=instance_pk)
    counter = 2
    while queryset.filter(slug=slug).exists():
        suffix = f"-{counter}"
        slug = f"{base[: max_length - len(suffix)]}{suffix}"
        counter += 1
    return slug