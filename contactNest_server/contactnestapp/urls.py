from django.urls import path
from .views import (
    UserRegistrationView,
    UserLoginView,
    ContactListCreateView,
    ContactDetailView,
    CategoryListCreateView,
    CategoryDetailView, VerifyEmailView
)

urlpatterns = [
    path('register/', UserRegistrationView.as_view(), name='user-register'),
    path("verify-email/<uid>/<token>/", VerifyEmailView.as_view(), name="verify-email"),
    path('login/', UserLoginView.as_view(), name='user-login'),
    path('contacts/', ContactListCreateView.as_view(), name='contact-list-create'),
    path('contacts/<int:pk>/', ContactDetailView.as_view(), name='contact-detail'),
    path('categories/', CategoryListCreateView.as_view(),
         name='category-list-create'),
    path('categories/<int:pk>/', CategoryDetailView.as_view(),
         name='category-detail'),
]
