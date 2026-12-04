"use client";

import { useState } from "react";
import styles from "./page.module.css";
import Banner from "@/components/Banner/Banner";
import TagSelect from "@/components/TagSelect/TagSelect";
import RecipeCard from "@/components/RecipeCard/RecipeCard";
import recipes from "@/data/recipes.json";

// retire les doublons et trie la liste
function unique(list) {
  const values = new Map();
  list.forEach((value) => {
    const key = value.toLowerCase();
    if (!values.has(key)) values.set(key, value);
  });
  return [...values.values()].sort();
}

// vérifie si une valeur est présente dans une liste sans tenir compte de la casse
function includesIgnoreCase(list, value) {
  return list.some((item) => item.toLowerCase() === value.toLowerCase());
}

// vérifie si deux chaînes sont égales sans tenir compte de la casse
function ignoreCase(a, b) {
  return a.toLowerCase() === b.toLowerCase();
}

export default function Home() {
  const [ingredientTags, setIngredientTags] = useState([]); // état pour les tags d'ingrédients sélectionnés
  const [applianceTags, setApplianceTags] = useState([]); // pour les tags d'appareils sélectionnés
  const [ustensilTags, setUstensilTags] = useState([]); // pour les tags d'ustensiles sélectionnés

  // recettes filtrées avec les tags sélectionnés
  const filteredRecipes = recipes.filter((recipe) => {
    const ingredients = recipe.ingredients.map((i) => i.ingredient); // extrait la liste des ingrédients de la recette

    // vérifie que tous les tags d'ingrédients, d'appareils et d'ustensiles sont présents
    return (
      ingredientTags.every((tag) => includesIgnoreCase(ingredients, tag)) &&
      applianceTags.every((tag) => ignoreCase(recipe.appliance, tag)) &&
      ustensilTags.every((tag) => includesIgnoreCase(recipe.ustensils, tag))
    );
  });

  // tags disponibles d'après les recettes restantes, sans ceux déjà sélectionnés

  // pour les ingrédients
  const ingredientOptions = unique(
    filteredRecipes.flatMap((r) => r.ingredients.map((i) => i.ingredient)) // extrait tous les ingrédients des recettes filtrées
  ).filter((tag) => !includesIgnoreCase(ingredientTags, tag)); // retire les ingrédients déjà sélectionnés

  // de même pour les appareils
  const applianceOptions = unique(
    filteredRecipes.map((r) => r.appliance)
  ).filter((tag) => !includesIgnoreCase(applianceTags, tag));

  // de même pour les ustensiles
  const ustensilOptions = unique(
    filteredRecipes.flatMap((r) => r.ustensils)
  ).filter((tag) => !includesIgnoreCase(ustensilTags, tag));

  // tags sélectionnés avec fonction de suppression
  const selectedTags = [
    ...ingredientTags.map((name) => ({ name, remove: () => setIngredientTags(ingredientTags.filter((t) => t !== name)) })), // tags d'ingrédients sélectionnés
    ...applianceTags.map((name) => ({ name, remove: () => setApplianceTags(applianceTags.filter((t) => t !== name)) })), // tags d'appareils sélectionnés
    ...ustensilTags.map((name) => ({ name, remove: () => setUstensilTags(ustensilTags.filter((t) => t !== name)) })), // tags d'ustensiles sélectionnés
  ];

  return (
    <>
      <Banner />

      <main className={styles.main}>
        <div className={styles.filters}>
          <div className={styles.tags}>
            <TagSelect
              label="Ingrédients"
              options={ingredientOptions}
              onSelect={(tag) => setIngredientTags([...ingredientTags, tag])}
            />
            <TagSelect
              label="Appareils"
              options={applianceOptions}
              onSelect={(tag) => setApplianceTags([...applianceTags, tag])}
            />
            <TagSelect
              label="Ustensiles"
              options={ustensilOptions}
              onSelect={(tag) => setUstensilTags([...ustensilTags, tag])}
            />
          </div>
          <p className={styles.count}>{filteredRecipes.length} recettes</p>
        </div>

        <ul className={styles.selectedTags}>
          {selectedTags.map((tag) => (
            <li key={tag.name} className={styles.selectedTag}>
              {tag.name}
              <button
                type="button"
                onClick={tag.remove}
                aria-label={`Retirer ${tag.name}`}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>

        <div className={styles.grid}>
          {filteredRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </main>
    </>
  );
}
