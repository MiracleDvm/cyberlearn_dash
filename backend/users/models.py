from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    avatar_url = models.URLField(blank=True, null=True)
    role = models.CharField(max_length=32, default='user')
