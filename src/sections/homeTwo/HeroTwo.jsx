import Button from "../../components/common/Button.jsx";
import HeroSlider from "../../components/common/HeroSlider.jsx";
import { slidesTwo } from "../../data/homeTwo.js";
import styles from "./HeroTwo.module.css";

export default function HeroTwo() {
  return (
    <HeroSlider
      variant="soft"
      slides={slidesTwo}
      renderCaption={(slide) => (
        <div className={`container ${styles.caption}`}>
          <h1>{slide.title}</h1>
          <p>
            Yachting is one of life's greatest pleasures! We help create unforgettable yacht charters from start to
            finish.
          </p>
          <div className={styles.actions}>
            <Button href="#" variant="ghost">
              Discover More
            </Button>
            <button className={styles.play} aria-label="Play video">
              <i className="fa-solid fa-play" />
            </button>
          </div>
        </div>
      )}
    />
  );
}
