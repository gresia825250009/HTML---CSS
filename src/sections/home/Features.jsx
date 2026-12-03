import FadeIn from "../../components/common/FadeIn.jsx";
import SectionHeading from "../../components/common/SectionHeading.jsx";
import { features } from "../../data/home.js";
import styles from "./Features.module.css";

export default function Features() {
  return (
    <section className="section-pad">
      <div className="container">
        <FadeIn>
          <SectionHeading script="Basic Features" title="Our Way to Success" />
        </FadeIn>
        <div className={`row gy-4 ${styles.grid}`}>
          {features.map((f, i) => (
            <FadeIn key={f.title} delay={(i % 3) * 120} className="col-lg-4 col-md-6">
              <article className={styles.card}>
                <span className={styles.corner} />
                <i className={`fa-solid ${f.icon} ${styles.icon}`} />
                <h4>{f.title}</h4>
                <p className="muted-text">{f.text}</p>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
