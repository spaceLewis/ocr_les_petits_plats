import Image from "next/image";
import Link from "next/link";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <Link href="/">
        <Image
          src="/images/les_petits_plats.svg"
          alt="Les Petits Plats"
          width={140}
          height={20}
        />
      </Link>
    </header>
  );
}
