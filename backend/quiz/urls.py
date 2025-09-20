from django.urls import path
from . import views

urlpatterns = [
    path('questions/', views.QuestionListView.as_view(), name='questions'),
    path('quiz/sessions', views.CreateSessionView.as_view(), name='create_session'),
    path('quiz/sessions/<uuid:pk>', views.GetSessionView.as_view(), name='get_session'),
    path('quiz/sessions/<uuid:pk>/submit', views.SubmitSessionView.as_view(), name='submit_session'),
]
