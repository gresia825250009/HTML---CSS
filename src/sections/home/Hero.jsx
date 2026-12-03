import Button from "../../components/common/Button.jsx";
import HeroSlider from "../../components/common/HeroSlider.jsx";
import { heroSlides } from "../../data/home.js";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <HeroSlider
      slides={heroSlides}
      renderCaption={(slide) => (
        <div className={styles.caption}>
          <h1>{slide.title}</h1>
          <p>{slide.text}</p>
          <Button href="#" variant="light">
            Discover More
          </Button>
        </div>
      )}
    />
  );
}
