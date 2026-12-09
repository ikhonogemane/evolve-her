from django.contrib import admin

from .models import Event, ProgrammeItem


class ProgrammeItemInline(admin.TabularInline):
    model = ProgrammeItem
    extra = 3
    fields = ("order", "time", "activity", "note")


@admin.register(Event)
class EventAdmin(admin.ModelAdmin):
    list_display = ("title", "date", "start_time", "venue", "price_regular", "capacity", "status")
    list_filter = ("status", "date")
    search_fields = ("title", "venue")
    prepopulated_fields = {"slug": ("title",)}
    date_hierarchy = "date"
    inlines = [ProgrammeItemInline]
    fieldsets = (
        (None, {"fields": ("title", "slug", "status", "description", "cover_image")}),
        ("When and where", {"fields": ("date", "start_time", "end_time", "venue", "address")}),
        ("Tickets", {"fields": ("price_regular", "price_early_bird", "early_bird_ends", "capacity", "includes")}),
        ("Dress code", {"fields": ("dress_code", "dress_colours")}),
    )
