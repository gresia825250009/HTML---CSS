import { useState } from "react";
import Eyebrow from "../../components/common/Eyebrow.jsx";
import FadeIn from "../../components/common/FadeIn.jsx";
import Photo from "../../components/common/Photo.jsx";
import PlayButton from "../../components/common/PlayButton.jsx";
import BookingCard from "./BookingCard.jsx";
import styles from "./WelcomeBooking.module.css";

export default function WelcomeBooking() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="section-pad">
      <div className="container">
        <div className="row gy-4">
          <FadeIn from="left" className="col-lg-7">
            <div className="row gx-3 align-items-start">
              <div className="col-md-5">
                <div className={styles.photo}>
                  <Photo name="welcome-two" />
                </div>
                <PlayButton size="sm" label={playing ? "Stop" : "Play"} onClick={() => setPlaying((v) => !v)} />
              </div>
              <div className="col-md-7">
                <Eyebrow>Who We Are</Eyebrow>
                <h2 className={styles.title}>Welcome to Sailing! Best Water Sports Agency in Thailand.</h2>
              </div>
            </div>
            <p className={`muted-text ${styles.intro}`}>
              <span>E</span>Yachts are places of entertainment, discovery and relaxation. Yacht rentals here adventure
              of a lifetime awaits you on control tomorrow with Floaty stabilished in 1999 power choiceand when nothing
              prevents being able nkinG.
            </p>
            <a href="#" className={styles.more} onClick={(e) => e.preventDefault()}>
              More About Us <i className="fa-solid fa-arrow-right" />
            </a>
          </FadeIn>

          <FadeIn from="right" className="col-lg-5">
            <BookingCard />
          </FadeIn>
        </div>

        <div className="row gy-4 mt-3">
          {[0, 1, 2].map((n) => (
            <FadeIn key={n} delay={n * 120} className="col-md-4">
              <BookingCard />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
