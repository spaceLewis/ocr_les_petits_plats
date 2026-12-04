import styles from "./SearchBar.module.css";

export default function SearchBar() {
  return (
    <form className={styles.searchBar}>
      <input
        type="text"
        className={styles.input}
        placeholder="Rechercher une recette, un ingrédient, ..."
        aria-label="Rechercher une recette"
      />
      <button type="submit" className={styles.button} aria-label="Rechercher">
        <span className={styles.icon} aria-hidden="true" />
      </button>
    </form>
  );
}
