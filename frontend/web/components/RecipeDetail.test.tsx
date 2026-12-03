import React from "react";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import RecipeDetail from "./RecipeDetail";
import type { Recipe } from "@/lib/api";

afterEach(() => {
  cleanup();
});
const recipe: Recipe = {
  id: 1,
  title_en: "Poha",
  title_hi: "पोहा",
  slug: "poha",
  description_en: "A light flattened rice breakfast.",
  cuisine: "Indian",
  region: "Maharashtrian",
  category: "Breakfast",
  diet: "vegetarian",
  prep_minutes: 10,
  cook_minutes: 15,
  total_minutes: 25,
  servings: 2,
  calories_per_serving: 250,
  ingredients: [{ name: "flattened rice", quantity: 150, unit: "g" }],
  instructions_en: ["Rinse the rice.", "Cook with spices."],
  instructions_hi: ["चावल धो लें।", "मसालों के साथ पकाएँ।"],
};

describe("RecipeDetail", () => {
  it("scales ingredient quantities when servings change", () => {
    render(<RecipeDetail recipe={recipe} />);
    expect(screen.getByText("150 g")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Increase servings" }));
    expect(screen.getByText("225 g")).toBeTruthy();
  });

  it("tracks completed cooking steps", () => {
    render(<RecipeDetail recipe={recipe} />);
    fireEvent.click(screen.getByRole("button", { name: "Complete step 1" }));
    expect(screen.getByText("1 of 2 steps complete")).toBeTruthy();
  });

  it("can switch the method to Hindi", () => {
    render(<RecipeDetail recipe={recipe} />);
    fireEvent.click(screen.getByRole("button", { name: "हिन्दी" }));
    expect(screen.getByText("चावल धो लें।")).toBeTruthy();
  });
});
