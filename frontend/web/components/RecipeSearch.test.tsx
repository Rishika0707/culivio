
import React from "react";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import RecipeSearch from "./RecipeSearch";
import type { Recipe } from "@/lib/api";

afterEach(() => {
  cleanup();
});

const recipes = [
  {
    id: 1,
    slug: "poha",
    title_en: "Poha",
    title_hi: "पोहा",
    cuisine: "Indian",
    region: "Maharashtra",
    category: "Breakfast",
    diet: "vegetarian",
    image_url: "",
    total_minutes: 20,
  },
  {
    id: 2,
    slug: "paneer-butter-masala",
    title_en: "Paneer Butter Masala",
    title_hi: "पनीर बटर मसाला",
    cuisine: "Indian",
    region: "North India",
    category: "Main Course",
    diet: "vegetarian",
    image_url: "",
    total_minutes: 40,
  },
] as Recipe[];

describe("RecipeSearch", () => {
  it("displays all recipes initially", () => {
    render(<RecipeSearch recipes={recipes} />);

    expect(screen.getByText("Poha")).toBeTruthy();
    expect(screen.getByText("Paneer Butter Masala")).toBeTruthy();
  });

  it("filters recipes by name", () => {
    render(<RecipeSearch recipes={recipes} />);

    fireEvent.change(screen.getByRole("searchbox"), {
      target: { value: "Poha" },
    });

    expect(screen.getByText("Poha")).toBeTruthy();
    expect(screen.queryByText("Paneer Butter Masala")).toBeNull();
  });

  it("filters recipes by cuisine", () => {
    render(<RecipeSearch recipes={recipes} />);

    fireEvent.change(screen.getByRole("searchbox"), {
      target: { value: "Indian" },
    });

    expect(screen.getByText("Poha")).toBeTruthy();
    expect(screen.getByText("Paneer Butter Masala")).toBeTruthy();
  });

  it("shows a message when no recipes match", () => {
    render(<RecipeSearch recipes={recipes} />);

    fireEvent.change(screen.getByRole("searchbox"), {
      target: { value: "Pizza" },
    });

    expect(
      screen.getByText("No recipes found. Try another search.")
    ).toBeTruthy();
  });

  it("links each recipe to its detail page", () => {
    render(<RecipeSearch recipes={recipes} />);

    expect(
      screen.getByRole("link", { name: /Poha/i }).getAttribute("href")
    ).toBe("/recipes/poha");

    expect(
      screen.getByRole("link", { name: /Paneer Butter Masala/i }).getAttribute("href")
    ).toBe("/recipes/paneer-butter-masala");
  });

  it("shows an empty state when there are no recipes", () => {
    render(<RecipeSearch recipes={[]} />);

    expect(
      screen.getByText("No recipes found. Try another search.")
    ).toBeTruthy();
  });
});
