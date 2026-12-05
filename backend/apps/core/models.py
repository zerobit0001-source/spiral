from django.db import models

from .utils import generate_unique_slug


class TimeStampedModel(models.Model):
    created_at = models.DateTimeField(auto_now_add=True, db_index=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True


class NamedSluggedModel(TimeStampedModel):
    name = models.CharField("name", max_length=150)
    slug = models.SlugField(
        "slug",
        max_length=160,
        unique=True,
        allow_unicode=True,
        blank=True,
        help_text="Leave blank to generate automatically from the name.",
    )

    class Meta:
        abstract = True

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = generate_unique_slug(
                type(self),
                self.name,
                instance_pk=self.pk,
                max_length=self._meta.get_field("slug").max_length,
            )
        super().save(*args, **kwargs)