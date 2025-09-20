from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
import os

class Command(BaseCommand):
    help = 'Create admin and test users if they do not exist. Uses env vars ADMIN_PASS and TEST_PASS.'

    def handle(self, *args, **options):
        User = get_user_model()
        admin_pass = os.environ.get('ADMIN_PASS', 'adminpass')
        test_pass = os.environ.get('TEST_PASS', 'testpass')
        if not User.objects.filter(username='admin').exists():
            User.objects.create_superuser(username='admin', email='admin@example.com', password=admin_pass, first_name='Admin', last_name='User')
            self.stdout.write('Created admin')
        else:
            self.stdout.write('Admin exists')
        if not User.objects.filter(username='tester').exists():
            User.objects.create_user(username='tester', email='tester@example.com', password=test_pass, first_name='Test', last_name='User')
            self.stdout.write('Created tester')
        else:
            self.stdout.write('Tester exists')
