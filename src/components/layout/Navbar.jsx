import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import Brand from "../common/Brand.jsx";
import { menu } from "../../data/navigation.js";
import styles from "./Navbar.module.css";

function DropdownItem({ item, open, onToggle }) {
  return (
    <li className={`${styles.item} ${open ? styles.open : ""}`}>
      <a
        href="#"
        className={styles.link}
        onClick={(e) => {
          e.preventDefault();
          onToggle();
        }}
      >
        {item.label} <i className={`fa-solid fa-angle-down ${styles.chevron}`} />
      </a>
      <ul className={styles.dropdown}>
        {item.children.map((child) => (
          <li key={child.label}>
            {child.to.startsWith("/") ? (
              <NavLink to={child.to} end className={({ isActive }) => (isActive ? styles.current : "")}>
                {child.label}
              </NavLink>
            ) : (
              <a href="#" onClick={(e) => e.preventDefault()}>
                {child.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </li>
  );
}

export default function Navbar() {
  const [stuck, setStuck] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openLabel, setOpenLabel] = useState(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const check = () => setStuck(window.scrollY > 60);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setOpenLabel(null);
  }, [pathname]);

  return (
    <header className={`${styles.header} ${stuck ? styles.stuck : ""}`}>
      <div className={`container ${styles.inner}`}>
        <Brand />

        <button className={styles.burger} onClick={() => setMenuOpen((v) => !v)} aria-label="Menu">
          <i className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"}`} />
        </button>

        <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`}>
          <ul>
            {menu.map((item) =>
              item.children ? (
                <DropdownItem
                  key={item.label}
                  item={item}
                  open={openLabel === item.label}
                  onToggle={() => setOpenLabel(openLabel === item.label ? null : item.label)}
                />
              ) : (
                <li key={item.label} className={styles.item}>
                  <NavLink
                    to={item.to}
                    end
                    className={({ isActive }) => `${styles.link} ${isActive ? styles.current : ""}`}
                  >
                    {item.label}
                  </NavLink>
                </li>
              )
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}
