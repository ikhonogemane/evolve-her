"""Load Evolve Her's 2026 experiences as closed events, so the site can show past events.

Run once:  python manage.py load_2026_events
Running it again does not create duplicates.
"""

from datetime import date, time
from decimal import Decimal

from django.core.management.base import BaseCommand

from events.models import Event

EVENTS_2026 = [
    dict(
        title="Pilates date",
        date=date(2026, 1, 24),
        start_time=time(9, 30),
        venue="Kimberley",
        price_regular=None,
        includes=["Pilates session", "Smoothies"],
        description="Pink mats, smoothies and sisterhood to start the year.",
    ),
    dict(
        title="Facial party",
        date=date(2026, 6, 27),
        start_time=time(10, 0),
        venue="Kimberley",
        price_regular=None,
        includes=[],
        description="An evening of skincare, pampering and slowing down together.",
    ),
    dict(
        title="Horse riding & photoshoot",
        date=date(2026, 8, 1),
        start_time=time(9, 0),
        venue="Kimberley",
        price_regular=None,
        includes=[],
        description="Saddle up and leave with photos to remember it.",
    ),
    dict(
        title="Movie night in PJs",
        date=date(2026, 8, 29),
        start_time=time(17, 0),
        end_time=time(20, 0),
        venue="New Park",
        address="4 Scanlan Street, New Park, Kimberley",
        price_regular=Decimal("400"),
        includes=["Fresh popcorn", "Welcome drink", "Meal", "Movie screening"],
        dress_code="Silks, fur & films",
        dress_colours=["#d93fb5", "#ffffff", "#e57bc0", "#f14ba3"],
        description="An evening to unwind, connect and enjoy great company.",
    ),
    dict(
        title="Wine tasting & pasta",
        date=date(2026, 9, 26),
        start_time=time(11, 0),
        end_time=time(16, 0),
        venue="Kimberley",
        price_regular=Decimal("400"),
        price_early_bird=Decimal("350"),
        early_bird_ends=date(2026, 9, 19),
        includes=["Wine tasting", "Pasta", "Networking"],
        dress_code="Chic pop of colour",
        dress_colours=["#f2761b", "#3f2ea3", "#e9e835"],
        description="Choose your tasting: alcoholic or non-alcoholic wine.",
    ),
    dict(
        title="Game on, ladies: padel tournament",
        date=date(2026, 10, 31),
        start_time=time(9, 0),
        end_time=time(12, 0),
        venue="The Grove",
        price_regular=Decimal("400"),
        includes=["Padel", "Refreshments", "Prizes", "Networking"],
        dress_code="Old money, padel edition",
        dress_colours=["#8e5d24", "#1d7a35", "#5f5226", "#1a14c4"],
        description="Serve. Sip. Socialize.",
    ),
    dict(
        title="2027 Vision board workshop",
        date=date(2026, 11, 28),
        start_time=time(10, 0),
        end_time=time(13, 0),
        venue="Kimberley",
        price_regular=Decimal("400"),
        includes=["Vision board creation", "All materials", "Inspiring women's panel", "Lunch & networking"],
        description="Envision, plan and prepare for the year ahead.",
    ),
]


class Command(BaseCommand):
    help = "Load Evolve Her's 2026 experiences as closed (past) events."

    def handle(self, *args, **options):
        created = 0
        for data in EVENTS_2026:
            data = dict(data)
            # Prices that were never published are stored as R0; the site hides a R0 price.
            data["price_regular"] = data["price_regular"] or Decimal("0")
            _, was_created = Event.objects.get_or_create(
                title=data.pop("title"),
                date=data.pop("date"),
                defaults={**data, "status": Event.Status.CLOSED},
            )
            created += was_created
        self.stdout.write(self.style.SUCCESS(f"{created} events added, {len(EVENTS_2026) - created} already there."))
