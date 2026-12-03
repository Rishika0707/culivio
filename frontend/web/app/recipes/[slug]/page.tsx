import { notFound } from "next/navigation";
import RecipeDetail from "@/components/RecipeDetail";
import { getRecipe } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function RecipePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const recipe = await getRecipe(slug);
  if (!recipe) notFound();
  return <RecipeDetail recipe={recipe} />;
}
