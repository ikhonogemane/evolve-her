import re
from decimal import ROUND_HALF_UP, Decimal

from django.core.exceptions import ValidationError
from django.db import models
from django.utils import timezone
from django.utils.text import slugify

HEX_COLOUR = re.compile(r"^#[0-9a-fA-F]{6}$")
DEPOSIT_RATE = Decimal("0.50")  # 50% deposit secures a seat (non-refundable)


class Event(models.Model):
    """One Evolve Her experience, e.g. a padel morning or a vision board workshop."""

    class Status(models.TextChoices):
        DRAFT = "draft", "Draft (only the team can see it)"
        PUBLISHED = "published", "Published (open for booking)"
        CLOSED = "closed", "Closed (shown, no new bookings)"

    title = models.CharField(max_length=120)
    slug = models.SlugField(
        max_length=140, unique=True, blank=True, help_text="Used in the web address. Filled in for you from the title."
    )
    date = models.DateField()
    start_time = models.TimeField()
    end_time = models.TimeField(null=True, blank=True)
    venue = models.CharField(max_length=120, help_text="e.g. The Grove")
    address = models.CharField(max_length=200, blank=True, help_text="e.g. 4 Scanlan Street, New Park, Kimberley")
    description = models.TextField(blank=True)

    price_regular = models.DecimalField("regular price (R)", max_digits=8, decimal_places=2)
    price_early_bird = models.DecimalField(
        "early bird price (R)", max_digits=8, decimal_places=2, null=True, blank=True
    )
    early_bird_ends = models.DateField(
        "early bird ends", null=True, blank=True, help_text="Last day the early bird price applies."
    )
    capacity = models.PositiveIntegerField("seats available", default=30)

    includes = models.JSONField(
        default=list, blank=True, help_text='What the ticket includes, e.g. ["Brunch", "Welcome drink"]'
    )
    dress_code = models.CharField(max_length=120, blank=True, help_text="e.g. Old money, padel edition")
    dress_colours = models.JSONField(
        default=list, blank=True, help_text='Up to four colours as hex codes, e.g. ["#8e5d24", "#1d7a35"]'
    )
    cover_image = models.ImageField(upload_to="events/", null=True, blank=True)

    status = models.CharField(max_length=10, choices=Status.choices, default=Status.DRAFT)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["date", "start_time"]

    def __str__(self):
        return f"{self.title} ({self.date:%d %b %Y})"

    def save(self, *args, **kwargs):
        if not self.slug:
            base = slugify(f"{self.title}-{self.date:%Y-%m-%d}") if self.date else slugify(self.title)
            slug, n = base, 2
            while Event.objects.filter(slug=slug).exclude(pk=self.pk).exists():
                slug, n = f"{base}-{n}", n + 1
            self.slug = slug
        super().save(*args, **kwargs)

    # ---------- validation ----------
    def clean(self):
        errors = {}
        if self.price_early_bird is not None and self.price_regular is not None:
            if self.price_early_bird >= self.price_regular:
                errors["price_early_bird"] = "The early bird price must be lower than the regular price."
            if not self.early_bird_ends:
                errors["early_bird_ends"] = "Say when the early bird price ends."
        if self.early_bird_ends and self.price_early_bird is None:
            errors["price_early_bird"] = "Add an early bird price, or clear the early bird end date."
        if self.early_bird_ends and self.date and self.early_bird_ends > self.date:
            errors["early_bird_ends"] = "The early bird price must end on or before the event date."
        if self.end_time and self.start_time and self.end_time <= self.start_time:
            errors["end_time"] = "The end time must be after the start time."
        if not isinstance(self.includes, list) or not all(isinstance(i, str) for i in self.includes):
            errors["includes"] = 'Use a list of words, e.g. ["Brunch", "Networking"].'
        if (
            not isinstance(self.dress_colours, list)
            or len(self.dress_colours) > 4
            or not all(isinstance(c, str) and HEX_COLOUR.match(c) for c in self.dress_colours)
        ):
            errors["dress_colours"] = 'Use up to four hex colours, e.g. ["#f2c6d0", "#ffffff"].'
        if errors:
            raise ValidationError(errors)

    # ---------- pricing ----------
    def early_bird_active(self, on=None):
        on = on or timezone.localdate()
        return bool(self.price_early_bird is not None and self.early_bird_ends and on <= self.early_bird_ends)

    def current_price(self, on=None):
        return self.price_early_bird if self.early_bird_active(on) else self.price_regular

    @staticmethod
    def deposit_for(amount):
        return (Decimal(amount) * DEPOSIT_RATE).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)

    @property
    def balance_due_date(self):
        """The balance is due the day before the event."""
        return self.date - timezone.timedelta(days=1)

    @property
    def is_bookable(self):
        return self.status == self.Status.PUBLISHED and self.date >= timezone.localdate()


class ProgrammeItem(models.Model):
    """One line of an event's programme, shown on the event page and every ticket."""

    event = models.ForeignKey(Event, on_delete=models.CASCADE, related_name="programme")
    time = models.TimeField()
    activity = models.CharField(max_length=120)
    note = models.CharField(max_length=200, blank=True)
    order = models.PositiveSmallIntegerField(default=0, help_text="Lower numbers show first.")

    class Meta:
        ordering = ["order", "time"]

    def __str__(self):
        return f"{self.time:%H:%M} {self.activity}"
