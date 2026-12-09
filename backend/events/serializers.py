from rest_framework import serializers

from .models import Event, ProgrammeItem


class ProgrammeItemSerializer(serializers.ModelSerializer):
    time = serializers.TimeField(format="%H:%M")

    class Meta:
        model = ProgrammeItem
        fields = ["time", "activity", "note"]


class EventListSerializer(serializers.ModelSerializer):
    start_time = serializers.TimeField(format="%H:%M")
    end_time = serializers.TimeField(format="%H:%M", allow_null=True)
    current_price = serializers.SerializerMethodField()
    early_bird_active = serializers.SerializerMethodField()
    deposit = serializers.SerializerMethodField()
    is_bookable = serializers.BooleanField(read_only=True)

    class Meta:
        model = Event
        fields = [
            "slug",
            "title",
            "date",
            "start_time",
            "end_time",
            "venue",
            "address",
            "price_regular",
            "price_early_bird",
            "early_bird_ends",
            "early_bird_active",
            "current_price",
            "deposit",
            "includes",
            "dress_code",
            "dress_colours",
            "cover_image",
            "status",
            "is_bookable",
        ]

    def get_current_price(self, obj):
        return str(obj.current_price())

    def get_early_bird_active(self, obj):
        return obj.early_bird_active()

    def get_deposit(self, obj):
        return str(Event.deposit_for(obj.current_price()))


class EventDetailSerializer(EventListSerializer):
    programme = ProgrammeItemSerializer(many=True, read_only=True)
    balance_due_date = serializers.DateField(read_only=True)

    class Meta(EventListSerializer.Meta):
        fields = EventListSerializer.Meta.fields + ["description", "capacity", "balance_due_date", "programme"]
