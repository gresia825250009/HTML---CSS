import Button from "../../components/common/Button.jsx";
import FadeIn from "../../components/common/FadeIn.jsx";
import Photo from "../../components/common/Photo.jsx";
import SectionHeading from "../../components/common/SectionHeading.jsx";
import { seasonBoats } from "../../data/homeTwo.js";
import styles from "./Seasons.module.css";

export default function Seasons() {
  return (
    <section className="section-pad bg-soft">
      <div className="container">
        <FadeIn>
          <SectionHeading script="Book Today" title="Yacht & Boats For All Seasons" />
        </FadeIn>
        <div className="row gy-3">
          {seasonBoats.map((boat, i) => (
            <FadeIn key={boat.name} delay={(i % 2) * 120} className="col-lg-6">
              <article className={styles.card}>
                <div className={styles.photo}>
                  <Photo name={boat.img} alt={boat.name} />
                  <button className={styles.heart} aria-label="Favorit">
                    <i className="fa-regular fa-heart" />
                  </button>
                </div>
                <div className={styles.body}>
                  <div className={styles.top}>
                    <small>{boat.place}</small>
                    <span>
                      <i className="fa-solid fa-star" /> 4.5/5
                    </span>
                  </div>
                  <h5>{boat.name}</h5>
                  <p>12 Guests . 6 Beds . 2 Cabins . 1 Bathroom</p>
                  <div className={styles.foot}>
                    <strong>${boat.price} / week</strong>
                    <Button href="#" size="sm">
                      Book Now
                    </Button>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
