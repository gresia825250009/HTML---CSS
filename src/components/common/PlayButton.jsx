import styles from "./PlayButton.module.css";

export default function PlayButton({ label = "Play", size = "lg", onClick }) {
  return (
    <button className={`${styles.play} ${styles[size]}`} onClick={onClick} aria-label="Play video">
      <span className={styles.ring} />
      <span className={styles.core}>{label}</span>
    </button>
  );
}
