import styles from "./SectionHeading.module.css";

export default function SectionHeading({ script, title, light = false, align = "center" }) {
  return (
    <div className={`${styles.wrap} ${light ? styles.light : ""} ${align === "left" ? styles.left : ""}`}>
      <div className={styles.script}>
        <span className={styles.dash} />
        <span className={styles.text}>{script}</span>
        <span className={styles.dash} />
      </div>
      {title && <h2>{title}</h2>}
    </div>
  );
}
