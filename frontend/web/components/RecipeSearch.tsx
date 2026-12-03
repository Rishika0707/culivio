
"use client";

import React, { useEffect, useMemo, useState } from "react";
import type { Recipe } from "@/lib/api";

type Props = {
  recipes: Recipe[];
};

export default function RecipeSearch({ recipes }: Props) {
  const [query, setQuery] = useState("");
  const [selectedCuisine, setSelectedCuisine] = useState("all");
  const [selectedDiet, setSelectedDiet] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  useEffect(() => {
  const params = new URLSearchParams(window.location.search);
  const categoryFromUrl = params.get("category");

  if (categoryFromUrl) {
    setSelectedCategory(categoryFromUrl);
  }
}, []);
  const cuisines = useMemo(
    () =>
      [...new Set(recipes.map((recipe) => recipe.cuisine).filter(Boolean))].sort(),
    [recipes]
  );

  const diets = useMemo(
    () =>
      [...new Set(recipes.map((recipe) => recipe.diet).filter(Boolean))].sort(),
    [recipes]
  );

  const categories = useMemo(
    () =>
      [...new Set(recipes.map((recipe) => recipe.category).filter(Boolean))].sort(),
    [recipes]
  );

  const filteredRecipes = useMemo(() => {
    const search = query.trim().toLowerCase();

    return recipes.filter((recipe) => {
      const matchesSearch =
        !search ||
        [
          recipe.title_en,
          recipe.title_hi,
          recipe.cuisine,
          recipe.region,
          recipe.category,
          recipe.diet,
          ...(recipe.ingredients ?? []).map((ingredient) => ingredient.name),
        ]
          .filter(Boolean)
          .some((value) => String(value).toLowerCase().includes(search));

      const matchesCuisine =
        selectedCuisine === "all" || recipe.cuisine === selectedCuisine;

      const matchesDiet =
        selectedDiet === "all" || recipe.diet === selectedDiet;

      const matchesCategory =
  selectedCategory === "all" ||
  String(recipe.category ?? "").trim().toLowerCase() ===
    selectedCategory.trim().toLowerCase();

      return (
        matchesSearch &&
        matchesCuisine &&
        matchesDiet &&
        matchesCategory
      );
    });
  }, [recipes, query, selectedCuisine, selectedDiet, selectedCategory]);

  function clearFilters() {
    setQuery("");
    setSelectedCuisine("all");
    setSelectedDiet("all");
    setSelectedCategory("all");
  }

  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8">
      <div className="mb-7">
        <h2 className="font-display text-3xl text-forest">
          Discover recipes
        </h2>
        <p className="mt-2 text-sm text-stone-500">
          Search dishes, ingredients and cuisines.
        </p>
      </div>

      {/* Search and dropdown filters */}
      <div className="grid gap-4 md:grid-cols-3">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search recipes, ingredients or dishes..."
          aria-label="Search recipes"
          className="w-full rounded-2xl border border-stone-200 bg-white px-5 py-4 text-sm text-forest outline-none focus:border-forest"
        />

        <select
          value={selectedCuisine}
          onChange={(event) => setSelectedCuisine(event.target.value)}
          aria-label="Filter by cuisine"
          className="w-full rounded-2xl border border-stone-200 bg-white px-5 py-4 text-sm text-forest outline-none focus:border-forest"
        >
          <option value="all">All cuisines</option>
          {cuisines.map((cuisine) => (
            <option key={cuisine} value={cuisine}>
              {cuisine}
            </option>
          ))}
        </select>

        <select
          value={selectedDiet}
          onChange={(event) => setSelectedDiet(event.target.value)}
          aria-label="Filter by diet"
          className="w-full rounded-2xl border border-stone-200 bg-white px-5 py-4 text-sm text-forest outline-none focus:border-forest"
        >
          <option value="all">All dietary preferences</option>
          {diets.map((diet) => (
            <option key={diet} value={diet}>
              {diet.replaceAll("_", " ")}
            </option>
          ))}
        </select>
      </div>

      {/* Category filters */}
      <div className="mt-5">
        <p className="mb-3 text-sm font-semibold text-forest">
          Explore by category
        </p>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            aria-pressed={selectedCategory === "all"}
            className={`rounded-full px-4 py-2 text-sm transition ${
              selectedCategory === "all"
                ? "bg-forest text-white"
                : "bg-[#edf1e9] text-forest hover:bg-[#dce5d8]"
            }`}
          >
            All recipes
          </button>

          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={selectedCategory === category}
              className={`rounded-full px-4 py-2 text-sm capitalize transition ${
                selectedCategory === category
                  ? "bg-forest text-white"
                  : "bg-[#edf1e9] text-forest hover:bg-[#dce5d8]"
              }`}
            >
              {category.replaceAll("_", " ")}
            </button>
          ))}
        </div>
      </div>

      {/* Results count and reset */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-stone-500" aria-live="polite">
          {filteredRecipes.length} recipes found
        </p>

        <button
          type="button"
          onClick={clearFilters}
          className="text-sm font-semibold text-terracotta hover:underline"
        >
          Clear filters
        </button>
      </div>

      {/* Recipe results */}
      {filteredRecipes.length === 0 ? (
        <p className="mt-8 rounded-2xl bg-[#f2eee5] p-8 text-center text-stone-500">
          No recipes found. Try another search.
        </p>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredRecipes.map((recipe) => (
            <a
              key={recipe.id}
              href={`/recipes/${recipe.slug}`}
              className="overflow-hidden rounded-3xl border border-stone-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
            >
              {recipe.image_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={recipe.image_url}
                  alt={recipe.title_en}
                  className="h-52 w-full object-cover"
                />
              ) : (
                <div className="flex h-52 items-center justify-center bg-[#eae5da] text-forest">
                  <span className="text-4xl">🍲</span>
                </div>
              )}

              <div className="p-5">
                <h3 className="font-display text-xl text-forest">
                  {recipe.title_en}
                </h3>

                {recipe.title_hi && (
                  <p className="mt-1 text-sm text-sage">
                    {recipe.title_hi}
                  </p>
                )}

                <p className="mt-3 text-sm text-stone-500">
                  {recipe.region || recipe.cuisine}
                  {recipe.total_minutes
                    ? ` · ${recipe.total_minutes} minutes`
                    : ""}
                </p>

                <span className="mt-2 inline-block rounded-full bg-[#edf1e9] px-3 py-1 text-xs capitalize text-forest">
                  {recipe.diet.replaceAll("_", " ")}
                </span>

                <span className="mt-4 block text-sm font-semibold text-terracotta">
                  View recipe →
                </span>
              </div>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
