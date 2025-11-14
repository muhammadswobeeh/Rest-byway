from django.db import models
from django.contrib.auth import get_user_model

User = get_user_model()


class Category(models.Model):
    name = models.CharField(max_length=100)
    icon = models.ImageField(upload_to="categories/", null=True, blank=True)

    def __str__(self):
        return self.name


class Course(models.Model):
    title = models.CharField(max_length=200)
    price = models.DecimalField(max_digits=8, decimal_places=2)
    # you can add category = models.ForeignKey(Category, ...) if needed

    def __str__(self):
        return self.title

class Purchase(models.Model):
    user = models.ForeignKey(User, related_name="purchases", on_delete=models.CASCADE)
    course = models.ForeignKey(Course, related_name="purchases", on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} bought {self.course.title}"
