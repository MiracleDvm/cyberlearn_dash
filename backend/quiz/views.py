from rest_framework import generics, permissions, status
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from .models import Question, QuizSession
from .serializers import QuestionSerializer, QuizSessionSerializer
import random

class QuestionListView(generics.ListAPIView):
    serializer_class = QuestionSerializer
    permission_classes = []
    def get_queryset(self):
        qs = Question.objects.filter(is_active=True)
        category = self.request.query_params.get('category')
        level = self.request.query_params.get('level')
        if category: qs = qs.filter(category=category)
        if level: qs = qs.filter(level=level)
        return qs

class CreateSessionView(generics.GenericAPIView):
    serializer_class = QuizSessionSerializer
    permission_classes = [permissions.IsAuthenticated]
    def post(self, request):
        category = request.data.get('category')
        level = request.data.get('level')
        qs = Question.objects.filter(category=category, level=level, is_active=True)
        if qs.count() < 10:
            return Response({'detail': 'Not enough questions'}, status=400)
        ids = list(qs.values_list('id', flat=True))
        sampled = random.sample(ids, 10)
        session = QuizSession.objects.create(user=request.user, category=category, level=level, question_ids=sampled)
        return Response(QuizSessionSerializer(session).data)

class GetSessionView(generics.RetrieveAPIView):
    serializer_class = QuizSessionSerializer
    permission_classes = [permissions.IsAuthenticated]
    queryset = QuizSession.objects.all()

class SubmitSessionView(generics.GenericAPIView):
    permission_classes = [permissions.IsAuthenticated]
    def post(self, request, pk):
        session = get_object_or_404(QuizSession, id=pk, user=request.user)
        answers = request.data.get('answers', [])
        questions = {str(q.id): q for q in Question.objects.filter(id__in=session.question_ids)}
        score = 0
        graded = []
        for a in answers:
            qid = a.get('qId')
            selected = a.get('selected')
            q = questions.get(qid)
            is_correct = (q is not None and selected == q.correct_index)
            if is_correct:
                score += 1
            graded.append({'qId': qid, 'selected': selected, 'isCorrect': is_correct, 'correctIndex': getattr(q,'correct_index',None), 'explanation': getattr(q,'explanation','')})
        session.answers = graded
        session.score = score
        session.status = 'completed'
        session.save()
        return Response({'score': score, 'graded': graded})
