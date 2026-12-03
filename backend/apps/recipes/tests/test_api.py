import pytest
from rest_framework.test import APIClient
from apps.recipes.models import Recipe

@pytest.mark.django_db
def test_public_recipe_search_only_returns_published():
    Recipe.objects.create(title_en="Poha", cuisine="Indian", region="Maharashtrian",
        category="Breakfast", diet="vegetarian", status="published")
    Recipe.objects.create(title_en="Private Draft", cuisine="Indian", category="Dinner",
        diet="vegetarian", status="draft")
    response = APIClient().get("/api/v1/recipes/?q=po")
    assert response.status_code == 200
    results = response.data["results"]
    assert len(results) == 1
    assert results[0]["title_en"] == "Poha"

@pytest.mark.django_db
def test_health_endpoint():
    response = APIClient().get("/api/v1/health/")
    assert response.status_code == 200
    assert response.data["status"] == "ok"
