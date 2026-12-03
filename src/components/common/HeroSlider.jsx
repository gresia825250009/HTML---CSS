import Photo from "./Photo.jsx";
import useCarousel from "../../hooks/useCarousel.js";
import styles from "./HeroSlider.module.css";

export default function HeroSlider({ slides, renderCaption, variant = "centered" }) {
  const { index, next, prev } = useCarousel(slides.length, 6000);
  const soft = variant === "soft";

  return (
    <section className={`${styles.hero} ${soft ? styles.short : ""}`}>
      {slides.map((slide, i) => (
        <div key={slide.img} className={`${styles.slide} ${i === index ? styles.active : ""}`}>
          <Photo name={slide.img} className={styles.bg} />
          <div className={soft ? styles.shadeSoft : styles.shade} />
          {renderCaption(slide)}
        </div>
      ))}
      <button className={`${styles.arrow} ${styles.left} ${soft ? styles.glass : ""}`} onClick={prev} aria-label="Sebelumnya">
        <i className="fa-solid fa-angle-left" />
      </button>
      <button className={`${styles.arrow} ${styles.right} ${soft ? styles.glass : styles.solid}`} onClick={next} aria-label="Berikutnya">
        <i className="fa-solid fa-angle-right" />
      </button>
    </section>
  );
}
