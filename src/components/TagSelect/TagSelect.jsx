"use client";

import { useState } from "react";
import styles from "./TagSelect.module.css";

export default function TagSelect({ label, options, onSelect }) {
  const [isOpen, setIsOpen] = useState(false); // état pour savoir si le menu déroulant est ouvert
  const [search, setSearch] = useState(""); // état pour le texte de recherche

  // options filtrées selon le texte de recherche
  const filteredOptions = options.filter((option) =>
    option.toLowerCase().includes(search.toLowerCase())
  );

  // fonction pour gérer la sélection d'une option
  function handleSelect(option) {
    onSelect(option);
    setSearch("");
    setIsOpen(false);
  }

  return (
    <div className={styles.wrapper}>
      <button
        type="button"
        className={styles.select}
        onClick={() => setIsOpen(!isOpen)} // bascule l'état du menu déroulant
      >
        {label}
      </button>

      {isOpen && (
        <div className={styles.dropdown}>
          <input
            type="text"
            className={styles.search}
            placeholder="Rechercher"
            aria-label={`Rechercher dans ${label}`}
            value={search}
            onChange={(e) => setSearch(e.target.value)} // met à jour le texte de recherche
          />
          <ul className={styles.list}>
            {filteredOptions.map((option) => (
              <li key={option}>
                <button
                  type="button"
                  className={styles.option}
                  onClick={() => handleSelect(option)} // gère la sélection d'une option
                >
                  {option}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
