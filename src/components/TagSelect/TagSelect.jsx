import styles from "./TagSelect.module.css";

export default function TagSelect({ label }) {
  return (
    <select className={styles.select} aria-label={label}>
      <option>{label}</option>
    </select>
  );
}
