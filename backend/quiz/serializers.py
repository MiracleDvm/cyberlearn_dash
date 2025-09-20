from rest_framework import serializers
from .models import Question, QuizSession

class QuestionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Question
        fields = '__all__'

class QuizSessionSerializer(serializers.ModelSerializer):
    class Meta:
        model = QuizSession
        read_only_fields = ('id','started_at')
        fields = '__all__'
