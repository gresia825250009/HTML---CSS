import Button from "../../components/common/Button.jsx";
import FadeIn from "../../components/common/FadeIn.jsx";
import styles from "./CallToAction.module.css";

export default function CallToAction() {
  return (
    <section className="section-pad" id="booking">
      <div className="container text-center">
        <FadeIn>
          <h2 className={styles.title}>
            Interested in Chartering
            <br />
            Your Yacht?
          </h2>
          <p className={`muted-text ${styles.text}`}>
            If you're already an Oyster yacht owner and considering offering for please, contact making the most of this
            valuable opportunity.
          </p>
          <Button href="#" variant="outline" size="compact">
            Contact Manager
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}
