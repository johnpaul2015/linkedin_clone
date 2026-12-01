from django.shortcuts import render
from rest_framework.generics import ListCreateAPIView
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.permissions import IsAuthenticated

from .models import Post
from .serializers import PostsSerializer

class PostListCreateView(ListCreateAPIView):
    queryset = Post.objects.all()
    serializer_class = PostsSerializer
    parser_classes = [MultiPartParser, FormParser] # what's the purpose of this line?
    permission_classes = [IsAuthenticated]