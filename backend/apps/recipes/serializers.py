from rest_framework import serializers
from .models import Recipe, Favorite, RecipeCollection

class RecipeSerializer(serializers.ModelSerializer):
    total_minutes = serializers.SerializerMethodField()
    class Meta:
        model = Recipe
        fields = ["id", "title_en", "title_hi", "slug", "description_en", "description_hi",
                  "cuisine", "region", "category", "diet", "prep_minutes", "cook_minutes",
                  "total_minutes", "servings", "calories_per_serving", "ingredients",
                  "instructions_en", "instructions_hi", "image_url", "video_url", "ai_generated"]
    def get_total_minutes(self, obj):
        return obj.prep_minutes + obj.cook_minutes

class FavoriteSerializer(serializers.ModelSerializer):
    recipe = RecipeSerializer(read_only=True)
    recipe_id = serializers.PrimaryKeyRelatedField(queryset=Recipe.objects.filter(status="published"), source="recipe", write_only=True)
    class Meta:
        model = Favorite
        fields = ["id", "recipe", "recipe_id", "created_at"]
        read_only_fields = ["id", "created_at"]

class CollectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = RecipeCollection
        fields = ["id", "name", "recipes", "created_at"]
        read_only_fields = ["id", "created_at"]
