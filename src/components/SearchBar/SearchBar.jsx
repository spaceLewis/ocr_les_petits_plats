import styles from "./SearchBar.module.css";

export default function SearchBar({ search, onSearchChange }) {
  return (
    <form className={styles.searchBar} onSubmit={(event) => event.preventDefault()}>
      <input
        type="text"
        className={styles.input}
        placeholder="Rechercher une recette, un ingrédient, ..."
        aria-label="Rechercher une recette"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)} // met à jour l'état de la recherche à chaque changement de valeur
      />
      <button type="submit" className={styles.button} aria-label="Rechercher">
        <span className={styles.icon} aria-hidden="true" />
      </button>
    </form>
  );
}
