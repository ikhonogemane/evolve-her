from datetime import date, time, timedelta
from decimal import Decimal

from django.core.exceptions import ValidationError
from django.core.management import call_command
from django.test import TestCase
from django.utils import timezone
from rest_framework.test import APIClient

from .models import Event, ProgrammeItem


def make_event(**kw):
    today = timezone.localdate()
    data = dict(
        title="Sisterhood brunch",
        date=today + timedelta(days=30),
        start_time=time(10, 0),
        end_time=time(13, 0),
        venue="Kimberley",
        price_regular=Decimal("400"),
        status=Event.Status.PUBLISHED,
    )
    data.update(kw)
    return Event.objects.create(**data)


class EventModelTests(TestCase):
    def test_slug_is_made_from_title_and_date_and_stays_unique(self):
        a = make_event()
        b = make_event()
        self.assertTrue(a.slug.startswith("sisterhood-brunch-"))
        self.assertNotEqual(a.slug, b.slug)

    def test_early_bird_price_applies_until_its_end_date(self):
        today = timezone.localdate()
        e = make_event(price_early_bird=Decimal("350"), early_bird_ends=today + timedelta(days=5))
        self.assertEqual(e.current_price(today), Decimal("350"))
        self.assertEqual(e.current_price(today + timedelta(days=6)), Decimal("400"))

    def test_deposit_is_half_the_price(self):
        self.assertEqual(Event.deposit_for(Decimal("350")), Decimal("175.00"))

    def test_balance_is_due_the_day_before(self):
        e = make_event(date=date(2027, 2, 13))
        self.assertEqual(e.balance_due_date, date(2027, 2, 12))

    def test_validation_catches_bad_prices_times_and_colours(self):
        e = make_event()
        e.price_early_bird = Decimal("450")
        e.early_bird_ends = e.date
        e.end_time = time(9, 0)
        e.dress_colours = ["pink"]
        with self.assertRaises(ValidationError) as ctx:
            e.full_clean()
        for field in ("price_early_bird", "end_time", "dress_colours"):
            self.assertIn(field, ctx.exception.message_dict)


class EventApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_list_shows_only_public_upcoming_events(self):
        make_event(title="Open")
        make_event(title="Hidden draft", status=Event.Status.DRAFT)
        make_event(title="Last year", date=date(2025, 5, 1), status=Event.Status.CLOSED)
        titles = [e["title"] for e in self.client.get("/api/events/").json()]
        self.assertEqual(titles, ["Open"])

    def test_past_list(self):
        make_event(title="Last year", date=date(2025, 5, 1), status=Event.Status.CLOSED)
        titles = [e["title"] for e in self.client.get("/api/events/?when=past").json()]
        self.assertEqual(titles, ["Last year"])

    def test_detail_includes_programme_in_order_and_prices(self):
        e = make_event()
        ProgrammeItem.objects.create(event=e, time=time(11, 0), activity="Panel", order=2)
        ProgrammeItem.objects.create(event=e, time=time(10, 0), activity="Welcome drinks", order=1)
        body = self.client.get(f"/api/events/{e.slug}/").json()
        self.assertEqual([p["activity"] for p in body["programme"]], ["Welcome drinks", "Panel"])
        self.assertEqual(body["programme"][0]["time"], "10:00")
        self.assertEqual(body["current_price"], "400.00")
        self.assertEqual(body["deposit"], "200.00")
        self.assertTrue(body["is_bookable"])

    def test_draft_detail_is_not_found(self):
        e = make_event(status=Event.Status.DRAFT)
        self.assertEqual(self.client.get(f"/api/events/{e.slug}/").status_code, 404)


class LoadEventsCommandTests(TestCase):
    def test_loads_2026_events_once(self):
        call_command("load_2026_events", stdout=open("/dev/null", "w"))
        call_command("load_2026_events", stdout=open("/dev/null", "w"))
        self.assertEqual(Event.objects.count(), 7)
        self.assertFalse(Event.objects.exclude(status=Event.Status.CLOSED).exists())
