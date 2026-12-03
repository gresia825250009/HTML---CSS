import Eyebrow from "../../components/common/Eyebrow.jsx";
import FadeIn from "../../components/common/FadeIn.jsx";
import Photo from "../../components/common/Photo.jsx";
import { exhibitionPhotos } from "../../data/homeTwo.js";
import styles from "./Exhibition.module.css";

export default function Exhibition() {
  return (
    <section className={styles.section}>
      <div className="container">
        <FadeIn>
          <Eyebrow>Latest Model</Eyebrow>
          <h2 className={styles.title}>Explore the beauty of our exhibition.</h2>
        </FadeIn>
        <div className={styles.grid}>
          {exhibitionPhotos.map((name, i) => (
            <FadeIn key={name} from="zoom" delay={i * 100} className={i < 2 ? styles.wide : styles.third}>
              <Photo name={name} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
