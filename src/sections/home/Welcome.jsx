import Button from "../../components/common/Button.jsx";
import FadeIn from "../../components/common/FadeIn.jsx";
import Photo from "../../components/common/Photo.jsx";
import styles from "./Welcome.module.css";

export default function Welcome() {
  return (
    <section className={styles.banner}>
      <Photo name="welcome" className={styles.bg} />
      <div className={`container ${styles.inner}`}>
        <div className="row">
          <div className="col-lg-5 offset-lg-6">
            <FadeIn from="zoom">
              <div className={styles.box}>
                <h3>Welcome!</h3>
                <p>
                  We charter professionally crewed, luxury yachts throughout the Caribbean from the British Virgin
                  Islands (BVI) to the Grenadines!
                </p>
                <Button href="#">View Special Offers</Button>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
