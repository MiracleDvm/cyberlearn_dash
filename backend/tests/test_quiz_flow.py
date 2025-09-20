from rest_framework.test import APITestCase, APIClient
from django.urls import reverse
from django.contrib.auth import get_user_model
from quiz.models import Question, QuizSession
from django.core.management import call_command

class QuizFlowTest(APITestCase):
    @classmethod
    def setUpTestData(cls):
        # load fixtures
        call_command('loaddata', 'questions.json', verbosity=0)
        User = get_user_model()
        cls.user = User.objects.create_user(username='tester', password='pass123')

    def setUp(self):
        self.client = APIClient()
        self.client.login(username='tester', password='pass123')

    def test_create_session_and_submit(self):
        resp = self.client.post('/api/quiz/sessions', {'category':'entreprise','level':'debutant'}, format='json')
        self.assertEqual(resp.status_code, 201)
        session_id = resp.data['id']
        # fetch session
        resp2 = self.client.get(f'/api/quiz/sessions/{session_id}')
        self.assertEqual(resp2.status_code, 200)
        # build answers (all zeros)
        qids = resp2.data['question_ids']
        answers = [{'qId': qid, 'selected': 0} for qid in qids]
        resp3 = self.client.post(f'/api/quiz/sessions/{session_id}/submit', {'answers': answers}, format='json')
        self.assertEqual(resp3.status_code, 200)
        self.assertIn('score', resp3.data)
