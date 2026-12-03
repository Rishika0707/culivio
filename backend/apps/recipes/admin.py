from django.contrib import admin
from .models import Recipe, Favorite, RecipeCollection

@admin.register(Recipe)
class RecipeAdmin(admin.ModelAdmin):
    list_display = ("title_en", "cuisine", "region", "diet", "status", "ai_generated", "created_at")
    list_filter = ("status", "diet", "cuisine", "region", "ai_generated")
    search_fields = ("title_en", "title_hi", "description_en")
    prepopulated_fields = {"slug": ("title_en",)}
    actions = ["approve_drafts"]
    @admin.action(description="Approve selected recipe drafts")
    def approve_drafts(self, request, queryset):
        queryset.filter(status=Recipe.Status.DRAFT).update(status=Recipe.Status.PUBLISHED)

admin.site.register(Favorite)
admin.site.register(RecipeCollection)
