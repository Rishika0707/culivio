from django.contrib import admin
from django.urls import path, include
from apps.recipes.views import health

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/v1/health/", health),
    path("api/v1/", include("apps.recipes.urls")),
]
