from django.utils import timezone
from rest_framework import generics

from .models import Event
from .serializers import EventDetailSerializer, EventListSerializer

PUBLIC_STATUSES = [Event.Status.PUBLISHED, Event.Status.CLOSED]


class EventListView(generics.ListAPIView):
    """GET /api/events/          upcoming events, soonest first
    GET /api/events/?when=past   past events, newest first"""

    serializer_class = EventListSerializer
    pagination_class = None

    def get_queryset(self):
        today = timezone.localdate()
        qs = Event.objects.filter(status__in=PUBLIC_STATUSES)
        if self.request.query_params.get("when") == "past":
            return qs.filter(date__lt=today).order_by("-date", "-start_time")
        return qs.filter(date__gte=today).order_by("date", "start_time")


class EventDetailView(generics.RetrieveAPIView):
    """GET /api/events/<slug>/   one event with its programme"""

    serializer_class = EventDetailSerializer
    lookup_field = "slug"

    def get_queryset(self):
        return Event.objects.filter(status__in=PUBLIC_STATUSES).prefetch_related("programme")
