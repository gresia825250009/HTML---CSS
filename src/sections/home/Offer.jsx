import Button from "../../components/common/Button.jsx";
import FadeIn from "../../components/common/FadeIn.jsx";
import Photo from "../../components/common/Photo.jsx";
import SectionHeading from "../../components/common/SectionHeading.jsx";
import { offers } from "../../data/home.js";
import styles from "./Offer.module.css";

export default function Offer() {
  return (
    <section className={styles.offer}>
      <Photo name="offer" className={styles.bg} />
      <div className={styles.shade} />
      <div className={`container ${styles.inner}`}>
        <FadeIn>
          <div className={styles.heading}>
            <SectionHeading script="Explore" title="What We Offer" light />
          </div>
        </FadeIn>
        <div className={styles.circles}>
          {offers.map((offer, i) => (
            <FadeIn key={offer.name} from="zoom" delay={i * 120}>
              <div className={styles.item}>
                <div className={styles.circle}>
                  <i className={`fa-solid ${offer.icon}`} />
                </div>
                <h5>{offer.name}</h5>
              </div>
            </FadeIn>
          ))}
        </div>
        <Button href="#">Learn More</Button>
      </div>
    </section>
  );
}
