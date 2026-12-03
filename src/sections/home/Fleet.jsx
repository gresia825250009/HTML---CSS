import Button from "../../components/common/Button.jsx";
import FadeIn from "../../components/common/FadeIn.jsx";
import Photo from "../../components/common/Photo.jsx";
import SectionHeading from "../../components/common/SectionHeading.jsx";
import Stars from "../../components/common/Stars.jsx";
import { fleet } from "../../data/home.js";
import styles from "./Fleet.module.css";

export default function Fleet() {
  return (
    <section className="section-pad" id="fleet">
      <div className="container">
        <FadeIn>
          <SectionHeading script="For Sale & Rent" title="Fleet of Luxury Boats" />
        </FadeIn>

        <div className="row gy-4 justify-content-center">
          {fleet.map((boat, i) => (
            <FadeIn key={boat.name} delay={i * 120} className="col-lg-4 col-md-6">
              <article className={styles.card}>
                <div className={styles.photo}>
                  <Photo name={boat.img} alt={boat.name} />
                </div>
                <div className={styles.body}>
                  <h4>{boat.name}</h4>
                  <Stars className={styles.stars}>
                    <span> (5.00 Rating)</span>
                  </Stars>
                  <div className={styles.foot}>
                    <div>
                      <small>From</small>
                      <div className={styles.price}>$10 - $300</div>
                    </div>
                    <Button href="#" variant="book">
                      Book Now <i className="fa-solid fa-arrow-right" />
                    </Button>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>

        <div className="text-center mt-5">
          <Button href="#/yacht-rent" variant="outline">
            View All Yachts
          </Button>
        </div>
      </div>
    </section>
  );
}
