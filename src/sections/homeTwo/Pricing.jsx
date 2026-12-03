import Button from "../../components/common/Button.jsx";
import FadeIn from "../../components/common/FadeIn.jsx";
import SectionHeading from "../../components/common/SectionHeading.jsx";
import { planPerks, plans } from "../../data/homeTwo.js";
import styles from "./Pricing.module.css";

export default function Pricing() {
  return (
    <section className="section-pad bg-grey">
      <div className="container">
        <FadeIn>
          <SectionHeading script="Pricing Plan" title="Choose Your Pricing Plan" />
        </FadeIn>
        <div className="row gy-4 align-items-stretch">
          {plans.map((plan, i) => (
            <FadeIn key={plan.name} delay={i * 120} className="col-lg-4 col-md-6">
              <article className={`${styles.plan} ${plan.featured ? styles.featured : ""}`}>
                <h4>{plan.name}</h4>
                <div className={styles.price}>
                  <span className={styles.dollar}>$</span>
                  <span className={styles.amount}>{plan.price}</span>
                  <small> / Week</small>
                </div>
                <ul>
                  {planPerks.map((perk, idx) => (
                    <li key={perk} className={plan.excluded.includes(idx) ? styles.off : ""}>
                      <i className="fa-solid fa-arrow-right" /> {perk}
                    </li>
                  ))}
                </ul>
                <Button href="#" block size="compact" variant={plan.featured ? "solid" : "outline"}>
                  Choose Plan
                </Button>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
