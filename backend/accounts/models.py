from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    """A staff login for the Evolve Her team.

    Guests never get accounts: they book without signing in.
    Only the team (Owners) and the door coordinators (Door) log in.
    """

    class Role(models.TextChoices):
        OWNER = "owner", "Owner"
        DOOR = "door", "Door coordinator"

    role = models.CharField(max_length=10, choices=Role.choices, default=Role.DOOR)
    phone = models.CharField("WhatsApp number", max_length=20, blank=True)

    @property
    def is_owner(self):
        return self.is_superuser or self.role == self.Role.OWNER

    @property
    def is_door(self):
        return self.role == self.Role.DOOR

    def __str__(self):
        return self.get_full_name() or self.username
