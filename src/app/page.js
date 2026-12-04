"use client";

import { useState } from "react";
import styles from "./page.module.css";
import Banner from "@/components/Banner/Banner";
import TagSelect from "@/components/TagSelect/TagSelect";
import RecipeCard from "@/components/RecipeCard/RecipeCard";
import recipes from "@/data/recipes.json";
const debug = process.env.NEXT_PUBLIC_DEBUG === "true";

// normalise le texte de recherche en mettant en minuscule et sans accents
function normalizeSearch(value) {
  return value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
}

// transforme un tag en clé normalisée (minuscule et sans s à la fin)
function tagKey(value) {
  return value.toLowerCase().replace(/s$/, "");
}

// retire les doublons et trie la liste
function unique(list) {
  const values = new Map();
  const sortedList = [...list].sort();
  if(debug){console.log('tag values before unique processing', sortedList);}
  sortedList.forEach((value) => {
    const key = tagKey(value);
    const existing = values.get(key);

    if (existing === undefined ||
      (existing.toLowerCase().endsWith("s") && !value.toLowerCase().endsWith("s")) // si l'existant est au pluriel, on remplace par le singulier
    ) {
      values.set(key, value);
    }
  });
  const uniqueValues = [...values.values()]
    .map((value) => value.charAt(0).toUpperCase() + value.slice(1)) // met la première lettre en majuscule
    .sort();
  if(debug){console.log('tag values after unique processing', uniqueValues);}
  return uniqueValues;
}

// vérifie si une valeur équivalente est présente dans une liste
function includesTag(list, value) {
  return list.some((item) => sameTag(item, value));
}

// compare les tags sans tenir compte de la casse ni du pluriel
function sameTag(a, b) {
  return tagKey(a) === tagKey(b);
}

export default function Home() {
  const [search, setSearch] = useState(""); // état pour le texte de recherche saisi par l'utilisateur
  const [ingredientTags, setIngredientTags] = useState([]); // état pour les tags d'ingrédients sélectionnés
  const [applianceTags, setApplianceTags] = useState([]); // pour les tags d'appareils sélectionnés
  const [ustensilTags, setUstensilTags] = useState([]); // pour les tags d'ustensiles sélectionnés

  const searchText = normalizeSearch(search.trim());

  // recherche dans les recettes puis applique les tags sélectionnés.
  const filteredRecipes = recipes.filter((recipe) => {
    const ingredients = recipe.ingredients.map((i) => i.ingredient); // extrait la liste des ingrédients de la recette

    // vérifie si la recette correspond au texte de recherche
    const matchesSearch =
      searchText.length < 3 || // si le texte de recherche fait moins de 3 caractères, on ignore la recherche
      normalizeSearch(recipe.name).includes(searchText) ||
      normalizeSearch(recipe.description).includes(searchText) ||
      ingredients.some((ingredient) => normalizeSearch(ingredient).includes(searchText));

    // vérifie que tous les tags d'ingrédients, d'appareils et d'ustensiles sont présents
    return (
      matchesSearch &&
      ingredientTags.every((tag) => includesTag(ingredients, tag)) &&
      applianceTags.every((tag) => sameTag(recipe.appliance, tag)) &&
      ustensilTags.every((tag) => includesTag(recipe.ustensils, tag))
    );
  });

  if (debug) {console.log("Recherche principale", { searchText, results: filteredRecipes.length });}

  // tags disponibles d'après les recettes restantes, sans ceux déjà sélectionnés

  // pour les ingrédients
  const ingredientOptions = unique(
    filteredRecipes.flatMap((r) => r.ingredients.map((i) => i.ingredient)) // extrait tous les ingrédients des recettes filtrées
  ).filter((tag) => !includesTag(ingredientTags, tag)); // retire les ingrédients déjà sélectionnés

  // de même pour les appareils
  const applianceOptions = unique(
    filteredRecipes.map((r) => r.appliance)
  ).filter((tag) => !includesTag(applianceTags, tag));

  // de même pour les ustensiles
  const ustensilOptions = unique(
    filteredRecipes.flatMap((r) => r.ustensils)
  ).filter((tag) => !includesTag(ustensilTags, tag));

  // tags sélectionnés avec fonction de suppression
  const selectedTags = [
    ...ingredientTags.map((name) => ({ name, remove: () => setIngredientTags(ingredientTags.filter((t) => t !== name)) })), // tags d'ingrédients sélectionnés
    ...applianceTags.map((name) => ({ name, remove: () => setApplianceTags(applianceTags.filter((t) => t !== name)) })), // tags d'appareils sélectionnés
    ...ustensilTags.map((name) => ({ name, remove: () => setUstensilTags(ustensilTags.filter((t) => t !== name)) })), // tags d'ustensiles sélectionnés
  ];

  return (
    <>
      <Banner search={search} onSearchChange={setSearch} />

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
        {filteredRecipes.length === 0 && searchText.length >= 3 && (
          <p role="status">
            Aucune recette ne contient ‘{search}’
            {selectedTags.length > 0
              ? ` avec ${selectedTags.length > 1 ? "les filtres" : "le filtre"} ${selectedTags.map((tag) => tag.name).join(", ")}`
              : ", vous pouvez chercher 'tarte aux pommes', 'poisson', etc."}
          </p>
        )}
      </main>
    </>
  );
}
