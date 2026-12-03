export type Ingredient = {
  name: string;
  quantity: number | string;
  unit?: string;
};

export type Recipe = {
  id: number;
  title_en: string;
  title_hi?: string;
  slug: string;
  description_en?: string;
  description_hi?: string;
  cuisine: string;
  region?: string;
  category: string;
  diet: string;
  prep_minutes: number;
  cook_minutes: number;
  total_minutes: number;
  servings: number;
  calories_per_serving: number | null;
  ingredients: Ingredient[];
  instructions_en: string[];
  instructions_hi?: string[];
  image_url?: string;
  video_url?: string;
  ai_generated?: boolean;
};

/**
 * Next.js server components must use Docker's service DNS name. Browser code
 * must use the host-published address. Keep these two URLs separate.
 */
export function getApiBaseUrl() {
  if (typeof window === "undefined") {
    return "http://backend:8000/api/v1";
  }

  return "http://localhost:8000/api/v1";
}
export async function getRecipes(query = ""): Promise<Recipe[]> {
  try {
    const API = getApiBaseUrl();
    const response = await fetch(`${API}/recipes/${query ? `?q=${encodeURIComponent(query)}` : ""}`, { cache: "no-store" });
    if (!response.ok) return [];
    const data = await response.json();
    return data.results ?? data;
  } catch {
    return [];
  }
}

export async function getRecipe(slug: string): Promise<Recipe | null> {
  try {
    const response = await fetch(`${getApiBaseUrl()}/recipes/${encodeURIComponent(slug)}/`, { cache: "no-store" });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}
