from django.db.models import Q
from django.http import JsonResponse
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Recipe, Favorite, RecipeCollection
from .serializers import RecipeSerializer, FavoriteSerializer, CollectionSerializer

def health(request):
    return JsonResponse({"status": "ok", "service": "culivo-api"})

class RecipeListView(generics.ListAPIView):
    serializer_class = RecipeSerializer
    permission_classes = [permissions.AllowAny]
    def get_queryset(self):
        qs = Recipe.objects.filter(status=Recipe.Status.PUBLISHED)
        params = self.request.query_params
        q = params.get("q", "").strip()
        if q:
            qs = qs.filter(
                Q(title_en__icontains=q) | Q(title_hi__icontains=q) |
                Q(description_en__icontains=q) | Q(cuisine__icontains=q) |
                Q(region__icontains=q) | Q(category__icontains=q)
            )
        for field in ("cuisine", "region", "category", "diet"):
            value = params.get(field)
            if value:
                qs = qs.filter(**{f"{field}__iexact": value})
        max_calories = params.get("max_calories")
        if max_calories:
            try:
                qs = qs.filter(calories_per_serving__lte=int(max_calories))
            except ValueError:
                qs = qs.none()
        return qs

class RecipeDetailView(generics.RetrieveAPIView):
    queryset = Recipe.objects.filter(status=Recipe.Status.PUBLISHED)
    serializer_class = RecipeSerializer
    lookup_field = "slug"
    permission_classes = [permissions.AllowAny]

class FavoriteListCreateView(generics.ListCreateAPIView):
    serializer_class = FavoriteSerializer
    permission_classes = [permissions.IsAuthenticated]
    def get_queryset(self):
        return Favorite.objects.filter(user=self.request.user).select_related("recipe")
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class FavoriteDeleteView(generics.DestroyAPIView):
    serializer_class = FavoriteSerializer
    permission_classes = [permissions.IsAuthenticated]
    def get_queryset(self):
        return Favorite.objects.filter(user=self.request.user)

class CollectionListCreateView(generics.ListCreateAPIView):
    serializer_class = CollectionSerializer
    permission_classes = [permissions.IsAuthenticated]
    def get_queryset(self):
        return RecipeCollection.objects.filter(user=self.request.user)
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class AIDraftCreateView(APIView):
    permission_classes = [permissions.IsAdminUser]
    def post(self, request):
        data = request.data.copy()
        data["ai_generated"] = True
        data["status"] = Recipe.Status.DRAFT
        serializer = RecipeSerializer(data=data)
        serializer.is_valid(raise_exception=True)
        recipe = Recipe.objects.create(**serializer.validated_data, ai_generated=True, status=Recipe.Status.DRAFT)
        return Response(RecipeSerializer(recipe).data, status=status.HTTP_201_CREATED)
