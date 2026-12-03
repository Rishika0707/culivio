
"use client";

import React, { useMemo, useState, type ReactNode } from "react";
import type { Ingredient, Recipe } from "@/lib/api";
import {
  ArrowLeft, BookOpen, Check, ChefHat, Clock3, Copy, Flame, Languages,
  Minus, Plus, Printer, ShoppingBasket, Timer, Users, Utensils, Youtube,
} from "lucide-react";

type Props = { recipe: Recipe };
type Language = "en" | "hi";

function formatAmount(value: number | string) {
  if (typeof value !== "number") return value;
  if (Number.isInteger(value)) return String(value);
  return Number(value.toFixed(2)).toString();
}

function scaledAmount(
  ingredient: Ingredient,
  baseServings: number,
  servings: number
) {
  const quantity = Number(ingredient.quantity);
  if (!Number.isFinite(quantity)) return String(ingredient.quantity ?? "");
  return formatAmount(
    (quantity * servings) / Math.max(baseServings, 1)
  );
}

const translations: Record<string, string> = {
  "flattened rice": "à¤ªà¥‹à¤¹à¤¾",
  onion: "à¤ªà¥à¤¯à¤¾à¤œà¤¼",
  paneer: "à¤ªà¤¨à¥€à¤°",
  tomato: "à¤Ÿà¤®à¤¾à¤Ÿà¤°",
  eggs: "à¤…à¤‚à¤¡à¥‡",
  potato: "à¤†à¤²à¥‚",
  breadcrumbs: "à¤¬à¥à¤°à¥‡à¤¡à¤•à¥à¤°à¤®à¥à¤¬à¥à¤¸",
  "green chilli": "à¤¹à¤°à¥€ à¤®à¤¿à¤°à¥à¤š",
  "coriander leaves": "à¤§à¤¨à¤¿à¤¯à¤¾ à¤ªà¤¤à¥à¤¤à¥€",
  "gram flour": "à¤¬à¥‡à¤¸à¤¨",
  water: "à¤ªà¤¾à¤¨à¥€",
  "milk powder": "à¤®à¤¿à¤²à¥à¤• à¤ªà¤¾à¤‰à¤¡à¤°",
  "all-purpose flour": "à¤®à¥ˆà¤¦à¤¾",
  sugar: "à¤šà¥€à¤¨à¥€",
  rice: "à¤šà¤¾à¤µà¤²",
  milk: "à¤¦à¥‚à¤§",
  cardamom: "à¤‡à¤²à¤¾à¤¯à¤šà¥€",
};

const unitTranslations: Record<string, string> = {
  g: "à¤—à¥à¤°à¤¾à¤®",
  kg: "à¤•à¤¿à¤²à¥‹à¤—à¥à¤°à¤¾à¤®",
  ml: "à¤®à¤¿à¤²à¥€à¤²à¥€à¤Ÿà¤°",
  litre: "à¤²à¥€à¤Ÿà¤°",
  medium: "à¤®à¤§à¥à¤¯à¤®",
  piece: "à¤¨à¤—",
};

const categoryTranslations: Record<string, string> = {
  Breakfast: "à¤¨à¤¾à¤¶à¥à¤¤à¤¾",
  "Main Course": "à¤®à¥à¤–à¥à¤¯ à¤­à¥‹à¤œà¤¨",
  Snacks: "à¤¸à¥à¤¨à¥ˆà¤•à¥à¤¸",
  Desserts: "à¤®à¤¿à¤ à¤¾à¤‡à¤¯à¤¾à¤",
};

const regionTranslations: Record<string, string> = {
  Maharashtrian: "à¤®à¤¹à¤¾à¤°à¤¾à¤·à¥à¤Ÿà¥à¤°à¥€à¤¯à¤¨",
  Punjabi: "à¤ªà¤‚à¤œà¤¾à¤¬à¥€",
  "North Indian": "à¤‰à¤¤à¥à¤¤à¤° à¤­à¤¾à¤°à¤¤à¥€à¤¯",
};

const labels = {
  en: {
    back: "Back to Discover",
    print: "Print",
    prep: "Preparation",
    cook: "Cooking",
    serves: "Servings",
    calories: "Calories",
    total: "minutes total",
    ingredients: "Your ingredients",
    need: "What you'll need",
    portions: "Adjust portions",
    checked: "checked",
    shopping: "Copy shopping list",
    copied: "Shopping list copied",
    clipboardError: "Clipboard access is unavailable",
    tutorial: "Watch the cooking tutorial",
    video: "Opens the linked video in a new tab",
    cooking: "Let's get cooking",
    method: "Step-by-step method",
    instructions: "English instructions",
    complete: "steps complete",
    mark: "Mark as complete",
    undo: "Undo",
    empty: "Cooking instructions have not been added for this recipe yet.",
    ready: "Your dish is ready to enjoy.",
    finished: "All cooking steps completed.",
    journal: "CULIVIO Â· RECIPE JOURNAL",
    nutrition:
      "Nutrition information is illustrative where supplied and may vary with ingredients and portion sizes. Adjust seasoning and cooking times to your ingredients and equipment.",
    vegetarian: "Vegetarian",
    nonVegetarian: "Non-vegetarian",
  },
  hi: {
    back: "à¤°à¥‡à¤¸à¤¿à¤ªà¥€ à¤¸à¥‚à¤šà¥€ à¤ªà¤° à¤µà¤¾à¤ªà¤¸ à¤œà¤¾à¤à¤",
    print: "à¤ªà¥à¤°à¤¿à¤‚à¤Ÿ à¤•à¤°à¥‡à¤‚",
    prep: "à¤¤à¥ˆà¤¯à¤¾à¤°à¥€",
    cook: "à¤ªà¤•à¤¾à¤¨à¥‡ à¤•à¤¾ à¤¸à¤®à¤¯",
    serves: "à¤•à¤¿à¤¤à¤¨à¥‡ à¤²à¥‹à¤—à¥‹à¤‚ à¤•à¥‡ à¤²à¤¿à¤",
    calories: "à¤•à¥ˆà¤²à¥‹à¤°à¥€",
    total: "à¤®à¤¿à¤¨à¤Ÿ à¤•à¥à¤²",
    ingredients: "à¤†à¤ªà¤•à¥€ à¤¸à¤¾à¤®à¤—à¥à¤°à¥€",
    need: "à¤†à¤µà¤¶à¥à¤¯à¤• à¤¸à¤¾à¤®à¤—à¥à¤°à¥€",
    portions: "à¤ªà¤°à¥‹à¤¸à¤¨à¥‡ à¤•à¥€ à¤®à¤¾à¤¤à¥à¤°à¤¾ à¤¬à¤¦à¤²à¥‡à¤‚",
    checked: "à¤šà¥‡à¤• à¤•à¤¿à¤ à¤—à¤",
    shopping: "à¤–à¤°à¥€à¤¦à¤¾à¤°à¥€ à¤¸à¥‚à¤šà¥€ à¤•à¥‰à¤ªà¥€ à¤•à¤°à¥‡à¤‚",
    copied: "à¤–à¤°à¥€à¤¦à¤¾à¤°à¥€ à¤¸à¥‚à¤šà¥€ à¤•à¥‰à¤ªà¥€ à¤¹à¥‹ à¤—à¤ˆ",
    clipboardError: "à¤‡à¤¸ à¤¬à¥à¤°à¤¾à¤‰à¤œà¤¼à¤° à¤®à¥‡à¤‚ à¤•à¥‰à¤ªà¥€ à¤¸à¥à¤µà¤¿à¤§à¤¾ à¤‰à¤ªà¤²à¤¬à¥à¤§ à¤¨à¤¹à¥€à¤‚ à¤¹à¥ˆ",
    tutorial: "à¤¬à¤¨à¤¾à¤¨à¥‡ à¤•à¤¾ à¤µà¥€à¤¡à¤¿à¤¯à¥‹ à¤¦à¥‡à¤–à¥‡à¤‚",
    video: "à¤µà¥€à¤¡à¤¿à¤¯à¥‹ à¤¨à¤ à¤Ÿà¥ˆà¤¬ à¤®à¥‡à¤‚ à¤–à¥à¤²à¥‡à¤—à¤¾",
    cooking: "à¤šà¤²à¤¿à¤ à¤–à¤¾à¤¨à¤¾ à¤¬à¤¨à¤¾à¤¤à¥‡ à¤¹à¥ˆà¤‚",
    method: "à¤¬à¤¨à¤¾à¤¨à¥‡ à¤•à¥€ à¤µà¤¿à¤§à¤¿",
    instructions: "à¤¹à¤¿à¤¨à¥à¤¦à¥€ à¤¨à¤¿à¤°à¥à¤¦à¥‡à¤¶",
    complete: "à¤šà¤°à¤£ à¤ªà¥‚à¤°à¥‡ à¤¹à¥à¤",
    mark: "à¤ªà¥‚à¤°à¤¾ à¤¹à¥à¤†",
    undo: "à¤µà¤¾à¤ªà¤¸ à¤•à¤°à¥‡à¤‚",
    empty: "à¤‡à¤¸ à¤°à¥‡à¤¸à¤¿à¤ªà¥€ à¤•à¥‡ à¤²à¤¿à¤ à¤…à¤­à¥€ à¤¨à¤¿à¤°à¥à¤¦à¥‡à¤¶ à¤‰à¤ªà¤²à¤¬à¥à¤§ à¤¨à¤¹à¥€à¤‚ à¤¹à¥ˆà¤‚à¥¤",
    ready: "à¤†à¤ªà¤•à¤¾ à¤¸à¥à¤µà¤¾à¤¦à¤¿à¤·à¥à¤Ÿ à¤µà¥à¤¯à¤‚à¤œà¤¨ à¤¤à¥ˆà¤¯à¤¾à¤° à¤¹à¥ˆà¥¤",
    finished: "à¤–à¤¾à¤¨à¤¾ à¤¬à¤¨à¤¾à¤¨à¥‡ à¤•à¥‡ à¤¸à¤­à¥€ à¤šà¤°à¤£ à¤ªà¥‚à¤°à¥‡ à¤¹à¥‹ à¤—à¤ à¤¹à¥ˆà¤‚à¥¤",
    journal: "CULIVIO Â· à¤°à¥‡à¤¸à¤¿à¤ªà¥€ à¤¸à¤‚à¤—à¥à¤°à¤¹",
    nutrition:
      "à¤ªà¥‹à¤·à¤£ à¤¸à¤‚à¤¬à¤‚à¤§à¥€ à¤œà¤¾à¤¨à¤•à¤¾à¤°à¥€ à¤…à¤¨à¥à¤®à¤¾à¤¨à¤¿à¤¤ à¤¹à¥ˆ à¤”à¤° à¤¸à¤¾à¤®à¤—à¥à¤°à¥€ à¤¤à¤¥à¤¾ à¤®à¤¾à¤¤à¥à¤°à¤¾ à¤•à¥‡ à¤…à¤¨à¥à¤¸à¤¾à¤° à¤¬à¤¦à¤² à¤¸à¤•à¤¤à¥€ à¤¹à¥ˆà¥¤ à¤…à¤ªà¤¨à¥‡ à¤‰à¤ªà¤•à¤°à¤£à¥‹à¤‚ à¤”à¤° à¤¸à¤¾à¤®à¤—à¥à¤°à¥€ à¤•à¥‡ à¤…à¤¨à¥à¤¸à¤¾à¤° à¤®à¤¸à¤¾à¤²à¥‹à¤‚ à¤¤à¤¥à¤¾ à¤ªà¤•à¤¾à¤¨à¥‡ à¤•à¥‡ à¤¸à¤®à¤¯ à¤®à¥‡à¤‚ à¤¬à¤¦à¤²à¤¾à¤µ à¤•à¤°à¥‡à¤‚à¥¤",
    vegetarian: "à¤¶à¤¾à¤•à¤¾à¤¹à¤¾à¤°à¥€",
    nonVegetarian: "à¤®à¤¾à¤‚à¤¸à¤¾à¤¹à¤¾à¤°à¥€",
  },
};

export default function RecipeDetail({ recipe }: Props) {
  const [servings, setServings] = useState(
    Math.max(1, recipe.servings || 2)
  );
  const [language, setLanguage] = useState<Language>("en");
  const [checkedIngredients, setCheckedIngredients] = useState<number[]>([]);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [notice, setNotice] = useState("");

  const t = labels[language];
  const ingredients = recipe.ingredients ?? [];

  const instructions =
    language === "hi" && recipe.instructions_hi?.length
      ? recipe.instructions_hi
      : recipe.instructions_en ?? [];

  const ingredientProgress = ingredients.length
    ? Math.round(
        (checkedIngredients.length / ingredients.length) * 100
      )
    : 0;

  const stepProgress = instructions.length
    ? Math.round(
        (completedSteps.length / instructions.length) * 100
      )
    : 0;

  function ingredientName(name: string) {
    return language === "hi"
      ? translations[name.toLowerCase()] ?? name
      : name;
  }

  function ingredientUnit(unit?: string) {
    if (!unit) return "";
    return language === "hi"
      ? unitTranslations[unit.toLowerCase()] ?? unit
      : unit;
  }

  function categoryName(category: string) {
    return language === "hi"
      ? categoryTranslations[category] ?? category
      : category;
  }

  const shoppingList = useMemo(
    () =>
      ingredients
        .map((item) => {
          const amount = scaledAmount(
            item,
            recipe.servings || 2,
            servings
          );
          const unit =
            language === "hi"
              ? unitTranslations[item.unit?.toLowerCase() ?? ""] ??
                item.unit ??
                ""
              : item.unit ?? "";

          const name =
            language === "hi"
              ? translations[item.name.toLowerCase()] ?? item.name
              : item.name;

          return `â€¢ ${amount}${unit ? ` ${unit}` : ""} ${name}`;
        })
        .join("\n"),
    [ingredients, recipe.servings, servings, language]
  );

  function toggleIngredient(index: number) {
    setCheckedIngredients((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index]
    );
  }

  function toggleStep(index: number) {
    setCompletedSteps((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index]
    );
  }

  async function copyShoppingList() {
    try {
      await navigator.clipboard.writeText(
        `${language === "hi" ? recipe.title_hi || recipe.title_en : recipe.title_en} â€” ${t.shopping}\n${shoppingList}`
      );
      setNotice(t.copied);
    } catch {
      setNotice(t.clipboardError);
    }

    window.setTimeout(() => setNotice(""), 2600);
  }

  const totalMinutes =
    recipe.total_minutes ||
    recipe.prep_minutes + recipe.cook_minutes;

  const dietLabel =
    recipe.diet === "vegetarian"
      ? t.vegetarian
      : t.nonVegetarian;

  return (
    <main className="min-h-screen bg-[#faf9f5] pb-20">
      <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-forest transition hover:text-terracotta"
          >
            <ArrowLeft size={17} />
            {t.back}
          </a>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() =>
                setLanguage(language === "en" ? "hi" : "en")
              }
              className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2 text-sm text-forest hover:border-forest"
            >
              <Languages size={16} />
              {language === "en" ? "à¤¹à¤¿à¤¨à¥à¤¦à¥€" : "English"}
            </button>

            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2 text-sm text-forest hover:border-forest"
            >
              <Printer size={16} />
              {t.print}
            </button>
          </div>
        </div>

        <section className="mt-7 grid overflow-hidden rounded-[2rem] bg-[#eae5da] lg:grid-cols-[1.05fr_.95fr]">
          <div className="relative min-h-[260px] bg-[#ddd6c8] lg:min-h-[440px]">
            {recipe.image_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={recipe.image_url}
                alt={recipe.title_en}
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full min-h-[260px] items-center justify-center text-forest/40 lg:min-h-[440px]">
                <Utensils size={72} strokeWidth={1.1} />
              </div>
            )}

            <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
              <span className="rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-forest">
                {language === "hi"
                  ? regionTranslations[recipe.region || ""] ||
                    recipe.region ||
                    recipe.cuisine
                  : recipe.region || recipe.cuisine}
              </span>
              <span className="rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-forest">
                {dietLabel}
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-terracotta">
              {t.journal}
            </p>

            <h1 className="mt-4 font-display text-4xl leading-tight text-forest sm:text-5xl">
              {language === "hi" && recipe.title_hi
                ? recipe.title_hi
                : recipe.title_en}
            </h1>

            {language === "hi" && (
              <p className="mt-2 text-base text-sage">
                {recipe.title_en}
              </p>
            )}

            <p className="mt-5 max-w-xl leading-7 text-stone-600">
              {language === "hi" && recipe.description_hi
                ? recipe.description_hi
                : recipe.description_en}
            </p>

            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              <Stat
                icon={<Timer size={17} />}
                label={t.prep}
                value={`${recipe.prep_minutes} min`}
              />
              <Stat
                icon={<Clock3 size={17} />}
                label={t.cook}
                value={`${recipe.cook_minutes} min`}
              />
              <Stat
                icon={<Users size={17} />}
                label={t.serves}
                value={String(servings)}
              />
              <Stat
                icon={<Flame size={17} />}
                label={t.calories}
                value={
                  recipe.calories_per_serving
                    ? `${recipe.calories_per_serving} kcal`
                    : "â€”"
                }
              />
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 text-sm text-stone-500">
              <span className="inline-flex items-center gap-2">
                <ChefHat size={17} />
                {categoryName(recipe.category)}
              </span>
              <span>Â·</span>
              <span>
                {totalMinutes} {t.total}
              </span>
            </div>
          </div>
        </section>

        <div className="mt-8 grid gap-8 lg:grid-cols-[.82fr_1.18fr]">
          <aside className="space-y-6">
            <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[.16em] text-terracotta">
                    {t.ingredients}
                  </p>
                  <h2 className="mt-1 font-display text-2xl text-forest">
                    {t.need}
                  </h2>
                </div>
                <ShoppingBasket className="text-sage" size={23} />
              </div>

              <div className="mt-5 flex items-center justify-between rounded-2xl bg-[#f5f2eb] p-3">
                <div>
                  <p className="text-xs text-stone-500">
                    {t.portions}
                  </p>
                  <p className="font-semibold text-forest">
                    {servings} {t.serves.toLowerCase()}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    aria-label="Decrease servings"
                    disabled={servings <= 1}
                    onClick={() =>
                      setServings((value) => Math.max(1, value - 1))
                    }
                    className="rounded-full border border-stone-200 bg-white p-2 text-forest disabled:opacity-30"
                  >
                    <Minus size={15} />
                  </button>

                  <button
                    aria-label="Increase servings"
                    disabled={servings >= 20}
                    onClick={() =>
                      setServings((value) => Math.min(20, value + 1))
                    }
                    className="rounded-full border border-stone-200 bg-white p-2 text-forest disabled:opacity-30"
                  >
                    <Plus size={15} />
                  </button>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between text-xs text-stone-500">
                <span>
                  {checkedIngredients.length} {t.checked} / {ingredients.length}
                </span>
                <span>{ingredientProgress}%</span>
              </div>

              <div className="mt-2 h-2 overflow-hidden rounded-full bg-stone-100">
                <div
                  className="h-full rounded-full bg-sage transition-all"
                  style={{ width: `${ingredientProgress}%` }}
                />
              </div>

              <ul className="mt-4 space-y-1">
                {ingredients.map((item, index) => {
                  const checked = checkedIngredients.includes(index);

                  return (
                    <li key={`${item.name}-${index}`}>
                      <label
                        className={`flex cursor-pointer items-center gap-3 rounded-xl px-2 py-3 transition hover:bg-[#f7f5ef] ${
                          checked ? "text-stone-400" : "text-stone-700"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleIngredient(index)}
                          className="h-4 w-4 accent-[#526b55]"
                        />

                        <span
                          className={`flex-1 text-sm ${
                            checked ? "line-through" : ""
                          }`}
                        >
                          {ingredientName(item.name)}
                        </span>

                        <span className="text-right text-xs tabular-nums text-stone-500">
                          {scaledAmount(
                            item,
                            recipe.servings || 2,
                            servings
                          )}{" "}
                          {ingredientUnit(item.unit)}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>

              <button
                onClick={copyShoppingList}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#263d2c]"
              >
                <Copy size={16} />
                {t.shopping}
              </button>

              {notice && (
                <p role="status" className="mt-3 text-center text-xs text-sage">
                  {notice}
                </p>
              )}
            </section>

            {recipe.video_url && (
              <a
                href={recipe.video_url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-3xl border border-stone-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className="rounded-2xl bg-[#f7e9e5] p-3 text-terracotta">
                  <Youtube size={24} />
                </span>
                <span className="flex-1">
                  <span className="block font-semibold text-forest">
                    {t.tutorial}
                  </span>
                  <span className="mt-1 block text-xs text-stone-500">
                    {t.video}
                  </span>
                </span>
                <BookOpen className="text-sage" size={18} />
              </a>
            )}
          </aside>

          <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[.16em] text-terracotta">
                  {t.cooking}
                </p>
                <h2 className="mt-1 font-display text-3xl text-forest">
                  {t.method}
                </h2>
              </div>

              <span className="rounded-full bg-[#edf1e9] px-3 py-1.5 text-xs font-semibold text-forest">
                {t.instructions}
              </span>
            </div>

            <div className="mt-5 flex items-center justify-between text-xs text-stone-500">
              <span>
                {completedSteps.length} / {instructions.length} {t.complete}
              </span>
              <span>{stepProgress}%</span>
            </div>

            <div className="mt-2 h-2 overflow-hidden rounded-full bg-stone-100">
              <div
                className="h-full rounded-full bg-terracotta transition-all"
                style={{ width: `${stepProgress}%` }}
              />
            </div>

            <ol className="mt-7 space-y-4">
              {instructions.map((step, index) => {
                const done = completedSteps.includes(index);

                return (
                  <li
                    key={`${index}-${step}`}
                    className={`flex gap-4 rounded-2xl border p-4 transition ${
                      done
                        ? "border-[#dce5d8] bg-[#f4f7f1]"
                        : "border-stone-100 bg-[#fcfbf8]"
                    }`}
                  >
                    <button
                      onClick={() => toggleStep(index)}
                      aria-label={`${done ? t.undo : t.mark} ${index + 1}`}
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                        done
                          ? "bg-sage text-white"
                          : "bg-[#e9e4d9] text-forest"
                      }`}
                    >
                      {done ? <Check size={17} /> : index + 1}
                    </button>

                    <div className="flex-1">
                      <p
                        className={`text-sm leading-7 ${
                          done
                            ? "text-stone-400 line-through"
                            : "text-stone-700"
                        }`}
                      >
                        {step}
                      </p>

                      <button
                        onClick={() => toggleStep(index)}
                        className="mt-2 text-xs font-semibold text-sage hover:text-forest"
                      >
                        {done ? t.undo : t.mark}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ol>

            {instructions.length === 0 && (
              <p className="mt-6 rounded-2xl bg-[#f5f2eb] p-5 text-sm text-stone-600">
                {t.empty}
              </p>
            )}

            {completedSteps.length === instructions.length &&
              instructions.length > 0 && (
                <div className="mt-6 rounded-2xl bg-[#edf1e9] p-5 text-center">
                  <p className="font-display text-xl text-forest">
                    {t.ready}
                  </p>
                  <p className="mt-1 text-sm text-sage">
                    {t.finished}
                  </p>
                </div>
              )}
          </section>
        </div>

        <p className="mt-8 text-center text-xs leading-5 text-stone-400">
          {t.nutrition}
        </p>
      </div>
    </main>
  );
}

function Stat({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-white/70 bg-white/75 p-3">
      <div className="flex items-center gap-1.5 text-sage">
        {icon}
        <span className="text-[11px]">{label}</span>
      </div>
      <p className="mt-1 text-sm font-semibold text-forest">{value}</p>
    </div>
  );
}

