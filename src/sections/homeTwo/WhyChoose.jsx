import FadeIn from "../../components/common/FadeIn.jsx";
import SectionHeading from "../../components/common/SectionHeading.jsx";
import { reasons } from "../../data/homeTwo.js";
import styles from "./WhyChoose.module.css";

export default function WhyChoose() {
  return (
    <section className="section-pad">
      <div className="container">
        <FadeIn>
          <SectionHeading script="What We Do" title="Whay Choose US" />
        </FadeIn>
        <div className="row gy-3">
          {reasons.map((reason, i) => (
            <FadeIn key={i} delay={(i % 3) * 100} className="col-lg-4 col-md-6">
              <div className={styles.card}>
                <span className={styles.icon}>
                  <i className={`fa-solid ${reason.icon}`} />
                </span>
                <div>
                  <h5>{reason.title}</h5>
                  <p>Perfectly simple &amp; easy to in our hour, when our ...</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
