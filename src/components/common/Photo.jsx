import { useState } from "react";
import styles from "./Photo.module.css";

export default function Photo({ name, alt = "", className = "" }) {
  const [broken, setBroken] = useState(false);
  const shift = [...name].reduce((n, c) => n + c.charCodeAt(0), 0) % 40;
  const fallback = `linear-gradient(135deg, hsl(${195 + shift} 70% 32%), hsl(${210 + shift} 75% 14%))`;

  return (
    <div className={`${styles.photo} ${className}`} style={{ background: fallback }}>
      {!broken && <img src={`/img/${name}.jpg`} alt={alt} loading="lazy" onError={() => setBroken(true)} />}
    </div>
  );
}
