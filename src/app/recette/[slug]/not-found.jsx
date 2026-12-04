import Image from "next/image";
import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <div className={styles.page}>
      <Link href="/" className={styles.logo}>
        <Image
          src="/images/les_petits_plats.svg"
          alt="Les Petits Plats"
          width={140}
          height={20}
        />
      </Link>
      <h1 className={styles.code}>404 :(</h1>
      <p className={styles.message}>La page que vous demandez est introuvable.</p>
    </div>
  );
}
