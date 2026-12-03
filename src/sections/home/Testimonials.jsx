import FadeIn from "../../components/common/FadeIn.jsx";
import Photo from "../../components/common/Photo.jsx";
import SectionHeading from "../../components/common/SectionHeading.jsx";
import { guests } from "../../data/home.js";
import styles from "./Testimonials.module.css";

export default function Testimonials() {
  return (
    <section className={styles.section}>
      <Photo name="testi-bg" className={styles.bg} />
      <div className={styles.shade} />
      <div className={`container ${styles.inner}`}>
        <FadeIn>
          <div className={styles.heading}>
            <SectionHeading script="Testimonials" title="The Best Days Are Spent" light />
          </div>
        </FadeIn>
        <div className="row gy-4">
          {guests.map((guest, i) => (
            <FadeIn key={guest.name} delay={i * 120} className="col-md-4">
              <div className={styles.quote}>
                <p>Your appreciation means the world to us, and we're delighted that you enjoyed your charter</p>
                <Photo name={guest.img} className={styles.avatar} />
                <h5>{guest.name}</h5>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
