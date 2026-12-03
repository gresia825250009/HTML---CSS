import FadeIn from "../components/common/FadeIn.jsx";
import Photo from "../components/common/Photo.jsx";
import SectionHeading from "../components/common/SectionHeading.jsx";
import { team } from "../data/shared.js";
import styles from "./Team.module.css";

export default function Team() {
  return (
    <section className="section-pad" id="team">
      <div className="container">
        <FadeIn>
          <SectionHeading script="Our Team" title="Meet Our Excellent Guides" />
        </FadeIn>
        <div className="row gy-4">
          {team.map((member, i) => (
            <FadeIn key={member.name} delay={i * 100} className="col-lg-3 col-md-6">
              <article className={styles.card}>
                <div className={styles.photo}>
                  <Photo name={member.img} alt={member.name} />
                  <span className={styles.tint} />
                  <button className={styles.share} aria-label="Share">
                    <i className="fa-solid fa-share-nodes" />
                  </button>
                </div>
                <div className={styles.info}>
                  <h5>{member.name}</h5>
                  <small>{member.role}</small>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
