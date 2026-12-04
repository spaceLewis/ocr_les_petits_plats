import Image from "next/image";
import styles from "./Banner.module.css";
import SearchBar from "@/components/SearchBar/SearchBar";

export default function Banner({ search, onSearchChange }) {
  return (
    <header className={styles.banner}>
      <Image
        src="/images/les_petits_plats.svg"
        alt="Les Petits Plats"
        width={140}
        height={20}
        className={styles.logo}
      />
      <h1 className={styles.title}>
        Découvrez nos recettes
        <br />
        du quotidien, simples et délicieuses
      </h1>
        <SearchBar search={search} onSearchChange={onSearchChange} /> 
      </header>
  );
}
