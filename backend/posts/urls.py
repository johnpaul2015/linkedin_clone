from django.urls import path
from .views import (
    PostCreateView,
)

urlpatterns = [
    path("api/posts/me/", PostCreateView.as_view(), name="post-create-view"),
]
