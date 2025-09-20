from rest_framework.test import APITestCase
from django.contrib.auth import get_user_model

class AuthTest(APITestCase):
    def test_register_and_login(self):
        User = get_user_model()
        u = User.objects.create_user(username='authuser', password='secret')
        resp = self.client.post('/api/auth/login/', {'username':'authuser','password':'secret'}, format='json')
        # TokenObtainPairView returns 200 with access and refresh
        self.assertIn(resp.status_code, (200,))
