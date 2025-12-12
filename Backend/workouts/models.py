from django.db import models

from django.db import models

class Workout(models.Model):
    title = models.CharField(max_length=200)
    details = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title
