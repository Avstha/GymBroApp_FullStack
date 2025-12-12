from django.urls import path
from .views import WorkoutListCreateView, WorkoutRetrieveUpdateDeleteView

urlpatterns = [
    path('', WorkoutListCreateView.as_view(), name='workout-list-create'),
    path('<int:pk>/', WorkoutRetrieveUpdateDeleteView.as_view(), name='workout-rud'),
]
