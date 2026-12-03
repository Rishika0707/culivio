from django.conf import settings
from django.db import models
from django.utils.text import slugify

class Recipe(models.Model):
    class Status(models.TextChoices):
        DRAFT = "draft", "Draft"
        PUBLISHED = "published", "Published"
        REJECTED = "rejected", "Rejected"
    class Diet(models.TextChoices):
        VEGETARIAN = "vegetarian", "Vegetarian"
        NON_VEGETARIAN = "non_vegetarian", "Non-vegetarian"
        VEGAN = "vegan", "Vegan"

    title_en = models.CharField(max_length=180)
    title_hi = models.CharField(max_length=180, blank=True)
    slug = models.SlugField(max_length=200, unique=True, blank=True)
    description_en = models.TextField(blank=True)
    description_hi = models.TextField(blank=True)
    cuisine = models.CharField(max_length=80, db_index=True)
    region = models.CharField(max_length=80, blank=True, db_index=True)
    category = models.CharField(max_length=60, db_index=True)
    diet = models.CharField(max_length=20, choices=Diet.choices, default=Diet.VEGETARIAN)
    prep_minutes = models.PositiveSmallIntegerField(default=0)
    cook_minutes = models.PositiveSmallIntegerField(default=0)
    servings = models.PositiveSmallIntegerField(default=2)
    calories_per_serving = models.PositiveIntegerField(null=True, blank=True)
    ingredients = models.JSONField(default=list)
    instructions_en = models.JSONField(default=list)
    instructions_hi = models.JSONField(default=list)
    image_url = models.URLField(blank=True)
    video_url = models.URLField(blank=True)
    source_name = models.CharField(max_length=180, blank=True)
    source_url = models.URLField(blank=True)
    ai_generated = models.BooleanField(default=False)
    status = models.CharField(max_length=12, choices=Status.choices, default=Status.DRAFT)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]
        indexes = [models.Index(fields=["status", "category"]), models.Index(fields=["cuisine", "region"])]

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title_en)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title_en

class Favorite(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="favorites")
    recipe = models.ForeignKey(Recipe, on_delete=models.CASCADE, related_name="favorited_by")
    created_at = models.DateTimeField(auto_now_add=True)
    class Meta:
        constraints = [models.UniqueConstraint(fields=["user", "recipe"], name="unique_user_recipe_favorite")]

class RecipeCollection(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="recipe_collections")
    name = models.CharField(max_length=100)
    recipes = models.ManyToManyField(Recipe, blank=True, related_name="collections")
    created_at = models.DateTimeField(auto_now_add=True)
    class Meta:
        unique_together = [("user", "name")]
