from django.urls import path
from . import views   # ✅ this is missing in your file
from .views import SignupView,CustomLoginView,CategoryListView



urlpatterns = [
    path('signup/', SignupView.as_view(), name="signup"),
    path("login/", CustomLoginView.as_view(), name="login"),
    path('api/categories/', CategoryListView.as_view(), name='category-list'),
    path("buy/", views.buy_course, name="buy_course"),
    path("purchases/<int:user_id>/", views.my_purchases, name="my_purchases"),
]
