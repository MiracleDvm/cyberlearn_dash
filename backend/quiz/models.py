from django.db import models
from django.conf import settings
import uuid

class Question(models.Model):
    CATEGORY_CHOICES = [("entreprise","Entreprise"),("dev","Développeurs"),("particulier","Particuliers")]
    LEVEL_CHOICES = [("debutant","Débutant"),("intermediaire","Intermédiaire"),("expert","Expert")]
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    category = models.CharField(max_length=32, choices=CATEGORY_CHOICES)
    level = models.CharField(max_length=32, choices=LEVEL_CHOICES)
    text = models.TextField()
    options = models.JSONField()
    correct_index = models.PositiveSmallIntegerField()
    explanation = models.TextField(blank=True)
    tags = models.JSONField(default=list)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

class QuizSession(models.Model):
    STATUS_CHOICES = [("inprogress","inprogress"),("completed","completed")]
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    category = models.CharField(max_length=32)
    level = models.CharField(max_length=32)
    question_ids = models.JSONField()
    answers = models.JSONField(default=list)
    score = models.IntegerField(null=True, blank=True)
    duration_sec = models.IntegerField(null=True, blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='inprogress')
    started_at = models.DateTimeField(auto_now_add=True)
    ended_at = models.DateTimeField(null=True, blank=True)
