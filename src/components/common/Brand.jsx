import { Link } from "react-router-dom";
import styles from "./Brand.module.css";

export default function Brand({ light = false }) {
  return (
    <Link to="/" className={`${styles.brand} ${light ? styles.light : ""}`}>
      <i className="fa-solid fa-dharmachakra" />
      <span>
        Trip<em>Zap</em>
      </span>
    </Link>
  );
}
