import Image from "next/image";
import { notFound } from "next/navigation";
import recipes from "@/data/recipes.json";
import Header from "@/components/Header/Header";
import styles from "./page.module.css";

export default async function RecipePage({ params }) {
  const { slug } = await params; // On récupère le slug depuis l'URL
  const recipe = recipes.find((recipe) => recipe.slug === slug); // On cherche la recette correspondante

  if (!recipe) {
    notFound();
  }

  return (
    <>
      <Header />

      <main className={styles.main}>
        <div className={styles.imageContainer}>
          <Image
            src={`/images/recettes/${recipe.image}`}
            alt={recipe.name}
            fill
            preload
            sizes="(max-width: 768px) 100vw, 40vw" /* définit la taille de l'image selon la largeur de l'écran */
            className={styles.image}
          />
        </div>

        <div className={styles.content}>
          <h1 className={styles.name}>{recipe.name}</h1>

          <h2 className={styles.subtitle}>Temps de préparation</h2>
          <span className={styles.time}>{recipe.time}min</span>

          <h2 className={styles.subtitle}>Ingrédients</h2>
          <ul className={styles.ingredients}>
            {recipe.ingredients.map((item) => (
              <li key={item.ingredient}>
                <span className={styles.itemName}>{item.ingredient}</span>
                <span className={styles.itemInfo}>
                  {item.quantity} {item.unit}
                </span>
              </li>
            ))}
          </ul>

          <h2 className={styles.subtitle}>Ustensiles nécessaires</h2>
          <ul className={styles.list}>
            {recipe.ustensils.map((ustensil) => (
              <li key={ustensil} className={styles.itemName}>
                {ustensil}
              </li>
            ))}
          </ul>

          <h2 className={styles.subtitle}>Appareils nécessaires</h2>
          <p className={styles.itemName}>{recipe.appliance}</p>

          <h2 className={styles.subtitle}>Recette</h2>
          <p className={styles.description}>{recipe.description}</p>
        </div>
      </main>
    </>
  );
}
