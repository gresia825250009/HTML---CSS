import styles from "./Dots.module.css";

export default function Dots({ total, current, onSelect, tone = "light" }) {
  return (
    <div className={`${styles.dots} ${tone === "dark" ? styles.dark : ""}`}>
      {Array.from({ length: total }, (_, i) => (
        <button key={i} className={i === current ? styles.on : ""} onClick={() => onSelect(i)} aria-label={`Slide ${i + 1}`} />
      ))}
    </div>
  );
}
