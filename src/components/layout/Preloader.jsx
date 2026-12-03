import { useEffect, useState } from "react";
import styles from "./Preloader.module.css";

export default function Preloader() {
  const [phase, setPhase] = useState("show");

  useEffect(() => {
    const a = setTimeout(() => setPhase("fade"), 900);
    const b = setTimeout(() => setPhase("gone"), 1500);
    return () => [a, b].forEach(clearTimeout);
  }, []);

  if (phase === "gone") return null;
  return (
    <div className={`${styles.cover} ${phase === "fade" ? styles.fade : ""}`}>
      <i className={`fa-solid fa-dharmachakra ${styles.wheel}`} />
    </div>
  );
}
