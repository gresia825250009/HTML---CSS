import { Link } from "react-router-dom";
import Photo from "./Photo.jsx";
import styles from "./PageBanner.module.css";

export default function PageBanner({ title, img = "hero1" }) {
  return (
    <section className={styles.banner}>
      <Photo name={img} alt="" className={styles.bg} />
      <div className={styles.overlay} />
      <div className={`container ${styles.content}`}>
        <h1>{title}</h1>
        <nav className={styles.crumbs} aria-label="breadcrumb">
          <Link to="/">Home</Link>
          <i className="fa-solid fa-angle-right" />
          <span>{title}</span>
        </nav>
      </div>
    </section>
  );
}
