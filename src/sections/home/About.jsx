import Button from "../../components/common/Button.jsx";
import FadeIn from "../../components/common/FadeIn.jsx";
import Photo from "../../components/common/Photo.jsx";
import SectionHeading from "../../components/common/SectionHeading.jsx";
import { aboutPoints } from "../../data/home.js";
import styles from "./About.module.css";

export default function About() {
  return (
    <section className="section-pad" id="about">
      <div className="container">
        <div className="row align-items-center gy-4">
          <FadeIn from="left" className="col-lg-6">
            <div className={styles.photo}>
              <Photo name="about" alt="Captain at the helm" />
            </div>
          </FadeIn>

          <FadeIn from="right" className="col-lg-6">
            <SectionHeading script="About Us" align="left" />
            <h2 className={styles.title}>Welcome to Amanus, the best yachting platform</h2>
            <p className="muted-text">
              Dimply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard
              dummy text ever since thewhen printer took this galleywhen an unknown printer took.
            </p>

            {aboutPoints.map((point) => (
              <div key={point.title}>
                <h5 className={styles.pointTitle}>
                  <span className={styles.bullet}>
                    <i className="fa-solid fa-arrow-right" />
                  </span>
                  {point.title}
                </h5>
                <p className="muted-text">{point.text}</p>
              </div>
            ))}

            <Button href="#" className={styles.more}>
              View More <i className="fa-solid fa-arrow-right" />
            </Button>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
