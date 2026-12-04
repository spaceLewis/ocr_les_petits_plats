import Link from "next/link";
import Image from "next/image";
import styles from "./RecipeCard.module.css";

export default function RecipeCard({ recipe }) {
  const { name, slug, image, time, description, ingredients } = recipe; /* destructuration de l'objet recipe */

  return (
    <article className={styles.card}>
      <div className={styles.imageContainer}>
        <Link href={`/recette/${slug}`} className={styles.imageLink}>
          <Image
            src={`/images/recettes/${image}`}
            alt={name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className={styles.image}
          />
        </Link>
        <span className={styles.time}>{time}min</span>
      </div>

      <div className={styles.content}>
        <h2 className={styles.name}>{name}</h2>

        <h3 className={styles.subtitle}>Recette</h3>
        <p className={styles.description}>{description}</p>

        <h3 className={styles.subtitle}>Ingrédients</h3>
        <ul className={styles.ingredients}>
          {ingredients.map((item) => (
            <li key={item.ingredient}>
              <span className={styles.ingredientName}>{item.ingredient}</span>
              <span className={styles.quantity}>
                {item.quantity} {item.unit}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
