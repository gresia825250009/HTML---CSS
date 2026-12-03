import Button from "../components/common/Button.jsx";
import FadeIn from "../components/common/FadeIn.jsx";
import PageBanner from "../components/common/PageBanner.jsx";
import Photo from "../components/common/Photo.jsx";
import SectionHeading from "../components/common/SectionHeading.jsx";
import { yachts } from "../data/pages.js";
import styles from "./InnerPages.module.css";

export default function YachtRentPage() {
  return (
    <>
      <PageBanner title="Our Yachts" img="hero-two-1" />
      <section className="section-pad">
        <div className="container">
          <FadeIn>
            <SectionHeading script="Our Fleet" title="Luxury Yachts For Rent" />
          </FadeIn>
          <div className="row gy-4">
            {yachts.map((yacht, i) => (
              <FadeIn key={i} delay={(i % 3) * 100} className="col-lg-4 col-md-6">
                <article className={styles.yachtCard}>
                  <div className={styles.yachtPhoto}>
                    <Photo name={yacht.img} alt={yacht.name} />
                  </div>
                  <div className={styles.yachtBody}>
                    <div className={styles.yachtTop}>
                      <small>{yacht.place}</small>
                      <span>
                        <i className="fa-solid fa-star" /> 4.5/5
                      </span>
                    </div>
                    <h5>{yacht.name}</h5>
                    <p>12 Guests . 6 Beds . 2 Cabins . 1 Bathroom</p>
                    <div className={styles.yachtFoot}>
                      <strong>${yacht.price} / week</strong>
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
    </>
  );
}
