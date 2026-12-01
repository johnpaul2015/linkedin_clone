from django.urls import path
from .views import (
    PostListCreateView,
)

urlpatterns = [
    path("api/posts/me/", PostListCreateView.as_view(), name="post-create-view"),
]
