from django.db import models
from django.conf import settings

class Post(models.Model):
    author = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE
    )
    title = models.CharField(max_length=200)
    content = models.TextField()

    class Visibility(models.TextChoices):
        PUBLIC = "Public", "public"
        PRIVATE = "Private", "private"
        CONNECTIONS = "Connections", "connections"
    visibility = models.CharField(max_length=11, choices=Visibility)

    is_edited = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

class PostMedia(models.Model):
    post = models.ForeignKey(Post, on_delete=models.CASCADE)
    file = models.FileField(upload_to="resumes/")

    class MediaType(models.TextChoices):
        IMG = "Image", "image"
        VID = "Video", "video"
        DOC = "Document", "document"
    media_type = models.CharField(max_length=8, choices=MediaType)

    position = models.PositiveIntegerField()
    created_at = models.DateTimeField(auto_now_add=True)