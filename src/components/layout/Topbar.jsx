import styles from "./Topbar.module.css";

export default function Topbar() {
  return (
    <div className={styles.bar}>
      <span>
        <i className="fa-solid fa-angle-left" /> Tripzap – Yacht, Yachting &amp; Boat Rental WordPress Theme
      </span>
      <a href="#" className={styles.cta} onClick={(e) => e.preventDefault()}>
        Get Unlimited Downloads
      </a>
    </div>
  );
}
