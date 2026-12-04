import styles from "./page.module.css";
import Banner from "@/components/Banner/Banner";
import TagSelect from "@/components/TagSelect/TagSelect";
import RecipeCard from "@/components/RecipeCard/RecipeCard";
import recipes from "@/data/recipes.json";

export default function Home() {
  return (
    <>
      <Banner />

      <main className={styles.main}>
        <div className={styles.filters}>
          <div className={styles.tags}>
            <TagSelect label="Ingrédients" />
            <TagSelect label="Appareils" />
            <TagSelect label="Ustensiles" />
          </div>
          <p className={styles.count}>{recipes.length} recettes</p>
        </div>

        <div className={styles.grid}>
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </main>
    </>
  );
}
