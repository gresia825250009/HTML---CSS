import useOnScreen from "../../hooks/useOnScreen.js";
import styles from "./FadeIn.module.css";

export default function FadeIn({ children, from = "up", delay = 0, className = "" }) {
  const [ref, seen] = useOnScreen();
  return (
    <div
      ref={ref}
      className={`${styles.base} ${styles[from]} ${seen ? styles.shown : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
