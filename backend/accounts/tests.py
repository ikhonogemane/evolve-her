from django.test import TestCase

from .models import User


class StaffRoleTests(TestCase):
    def test_new_staff_default_to_door_role(self):
        user = User.objects.create_user("coordinator", password="x-Strong-pass-123")
        self.assertTrue(user.is_door)
        self.assertFalse(user.is_owner)

    def test_owner_role_and_superuser_count_as_owner(self):
        owner = User.objects.create_user("team", password="x-Strong-pass-123", role=User.Role.OWNER)
        admin = User.objects.create_superuser("ikho", password="x-Strong-pass-123")
        self.assertTrue(owner.is_owner)
        self.assertTrue(admin.is_owner)
