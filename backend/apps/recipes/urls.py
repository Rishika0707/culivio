from django.urls import path
from .views import RecipeListView, RecipeDetailView, FavoriteListCreateView, FavoriteDeleteView, CollectionListCreateView, AIDraftCreateView

urlpatterns = [
    path("recipes/", RecipeListView.as_view(), name="recipe-list"),
    path("recipes/<slug:slug>/", RecipeDetailView.as_view(), name="recipe-detail"),
    path("favorites/", FavoriteListCreateView.as_view(), name="favorite-list-create"),
    path("favorites/<int:pk>/", FavoriteDeleteView.as_view(), name="favorite-delete"),
    path("collections/", CollectionListCreateView.as_view(), name="collection-list-create"),
    path("admin/ai-drafts/", AIDraftCreateView.as_view(), name="ai-draft-create"),
]
