
import {
  ArrowRight,
  Clock3,
  Flame,
  Heart,
  Leaf,
  Sparkles,
  Utensils,
} from "lucide-react";
import RecipeSearch from "@/components/RecipeSearch";
import { getRecipes } from "@/lib/api";

type HomeProps = {
  searchParams: {
    category?: string;
  };
};

const moods = [
  { name: "Breakfast", emoji: "☀️", category: "breakfast" },
  { name: "Main course", emoji: "🍛", category: "main course" },
  { name: "Snacks", emoji: "🥙", category: "snacks" },
  { name: "Desserts", emoji: "🍰", category: "desserts" },
];

function normalizeCategory(value?: string | null) {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/_/g, " ")
    .replace(/-/g, " ");
}

export default async function Home({ searchParams }: HomeProps) {
  const recipes = await getRecipes();

  const selectedCategory = normalizeCategory(searchParams.category);

  const visibleRecipes = selectedCategory
    ? recipes.filter(
        (recipe) =>
          normalizeCategory(recipe.category) === selectedCategory
      )
    : recipes;

  const selectedMood = moods.find(
    (mood) => mood.category === selectedCategory
  );

  return (
    <main className="min-h-screen">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <a href="/" className="font-display text-3xl font-bold tracking-tight text-forest">
          culivio<span className="text-terracotta">.</span>
        </a>

        <nav className="hidden items-center gap-8 text-sm text-stone-600 md:flex">
          <a href="#discover" className="hover:text-forest">Discover</a>
          <a href="#categories" className="hover:text-forest">Categories</a>
          <a href="#velvoria" className="hover:text-forest">Velvoria AI</a>
        </nav>

        <a href="/admin" className="rounded-full border border-stone-200 px-4 py-2 text-sm">
          Admin
        </a>
      </header>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 pb-16 pt-10 md:grid-cols-[1.05fr_.95fr] md:items-center md:pt-16">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#e9eee7] px-4 py-2 text-xs font-semibold uppercase tracking-[.16em] text-forest">
            <Sparkles size={14} /> Cook · Discover · Enjoy
          </div>

          <h1 className="max-w-xl font-display text-5xl leading-[1.08] text-forest md:text-7xl">
            Discover the joy of <em className="text-terracotta">cooking.</em>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-stone-600">
            Find recipes worth sharing, explore India's regional flavours and make every meal a little more inspired.
          </p>

          <div className="mt-8 max-w-xl">
            <RecipeSearch recipes={recipes} />
          </div>

          <div className="mt-5 flex flex-wrap gap-2 text-xs text-stone-500">
            <span>Try:</span>
            {["Paneer", "Poha", "Biryani", "Pasta"].map((item) => (
              <span key={item} className="rounded-full bg-white px-3 py-1.5 ring-1 ring-stone-200">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-[2rem] bg-[#e8dfcf]">
            <img
              src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200&q=85"
              alt="Fresh colourful meal in a bowl"
              className="h-[420px] w-full object-cover md:h-[540px]"
            />
          </div>

          <div className="absolute -bottom-5 -left-4 rounded-2xl bg-white p-4 shadow-xl md:left-[-2rem]">
            <div className="flex items-center gap-3">
              <span className="rounded-xl bg-[#edf1e9] p-3 text-forest">
                <Leaf size={20} />
              </span>
              <div>
                <p className="text-sm font-semibold">Made for your table</p>
                <p className="text-xs text-stone-500">Everyday inspiration</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="categories" className="bg-[#f2eee5] py-14">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-7">
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-terracotta">
              Find your craving
            </p>
            <h2 className="mt-2 font-display text-3xl text-forest md:text-4xl">
              Explore by mood
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {moods.map((mood) => (
              <a
                key={mood.category}
                href={`/?category=${encodeURIComponent(mood.category)}#discover`}
                className={`rounded-2xl p-6 transition hover:-translate-y-1 hover:shadow-lg ${
                  selectedCategory === mood.category
                    ? "bg-[#e1e8dc] ring-2 ring-forest"
                    : "bg-white"
                }`}
              >
                <div className="text-3xl">{mood.emoji}</div>
                <p className="mt-4 font-semibold text-forest">{mood.name}</p>
                <p className="mt-1 text-xs text-stone-500">
                  Explore recipes <ArrowRight className="inline" size={12} />
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="discover" className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-terracotta">
              A little inspiration
            </p>
            <h2 className="mt-2 font-display text-3xl text-forest md:text-4xl">
              {selectedMood
                ? `${selectedMood.name} recipes`
                : "Recipes to try"}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-stone-500">
              {visibleRecipes.length} recipes found
            </span>

            {selectedCategory && (
              <a href="/#discover" className="text-sm font-semibold text-terracotta hover:underline">
                Show all
              </a>
            )}
          </div>
        </div>

        {visibleRecipes.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleRecipes.map((recipe) => (
              <a
                href={`/recipes/${recipe.slug}`}
                key={recipe.id}
                className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-stone-100 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-48 items-center justify-center bg-[#e9e4d9]">
                  <Utensils size={36} className="text-[#9a9a80]" />
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between text-xs text-stone-500">
                    <span>{recipe.region || recipe.cuisine}</span>
                    <span className="rounded-full bg-[#edf1e9] px-3 py-1 text-forest">
                      {recipe.diet.replace("_", " ")}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl text-forest">
                    {recipe.title_en}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-sm text-stone-500">
                    {recipe.description_en}
                  </p>

                  <div className="mt-5 flex items-center gap-4 border-t border-stone-100 pt-4 text-xs text-stone-500">
                    <span className="flex items-center gap-1">
                      <Clock3 size={14} />
                      {recipe.total_minutes} min
                    </span>
                    <span className="flex items-center gap-1">
                      <Flame size={14} />
                      {recipe.calories_per_serving ?? "—"} kcal
                    </span>
                    <Heart size={15} className="ml-auto" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-stone-300 p-12 text-center">
            <p className="font-semibold text-forest">
              No {selectedMood?.name.toLowerCase() ?? "matching"} recipes found yet.
            </p>
            <p className="mt-2 text-sm text-stone-500">
              Add recipes with this category to see them here.
            </p>
            <a href="/#discover" className="mt-4 inline-block text-sm font-semibold text-terracotta hover:underline">
              View all recipes
            </a>
          </div>
        )}
      </section>

      <section id="velvoria" className="mx-auto max-w-7xl px-6 pb-20">
        <div className="flex flex-col justify-between gap-6 rounded-[2rem] bg-forest p-8 text-white md:flex-row md:items-center md:p-12">
          <div>
            <div className="flex items-center gap-2 text-sm text-[#e8d2ae]">
              <Sparkles size={16} /> MEET YOUR COOKING COMPANION
            </div>
            <h2 className="mt-4 font-display text-4xl">
              A little help from <em>Velvoria.</em>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-white/70">
              Have ingredients but no idea what to cook? Velvoria will help you find inspiration, adapt recipes and learn new techniques.
            </p>
          </div>

          <a
            href="mailto:hello@culivio.example"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#e4c69b] px-6 py-4 font-semibold text-forest"
          >
            Explore AI assistant <ArrowRight size={17} />
          </a>
        </div>
      </section>

      <footer className="border-t border-stone-200 px-6 py-8 text-center text-xs text-stone-500">
        © {new Date().getFullYear()} CULIVIO. Cook · Discover · Enjoy.
      </footer>
    </main>
  );
}
