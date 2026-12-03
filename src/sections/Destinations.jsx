import FadeIn from "../components/common/FadeIn.jsx";
import Photo from "../components/common/Photo.jsx";
import SectionHeading from "../components/common/SectionHeading.jsx";
import Button from "../components/common/Button.jsx";
import { destinations } from "../data/shared.js";
import styles from "./Destinations.module.css";

export default function Destinations({ tone }) {
  return (
    <section className={`section-pad ${tone === "grey" ? "bg-grey" : ""}`} id="destinations">
      <div className="container">
        <FadeIn>
          <SectionHeading script="Places To Go" title="The Perfect Destinations" />
        </FadeIn>

        <div className={styles.grid}>
          {destinations.map((place, i) => (
            <FadeIn key={place.name} delay={i * 80} className={`${styles.cell} ${styles[`area_${place.area}`]}`}>
              <div className={styles.card}>
                <Photo name={place.img} alt={place.name} />
                <h5>{place.name}</h5>
              </div>
            </FadeIn>
          ))}
        </div>

        <div className="text-center mt-5">
          <Button href="#/destinations-details" variant="outline">
            All Destinations
          </Button>
        </div>
      </div>
    </section>
  );
}
