import { useState } from "react";
import Dots from "../../components/common/Dots.jsx";
import FadeIn from "../../components/common/FadeIn.jsx";
import Photo from "../../components/common/Photo.jsx";
import SectionHeading from "../../components/common/SectionHeading.jsx";
import Stars from "../../components/common/Stars.jsx";
import { customerQuote, customers } from "../../data/homeTwo.js";
import styles from "./TestimonialsTwo.module.css";

const PER_PAGE = 2;

export default function TestimonialsTwo() {
  const pageCount = Math.ceil(customers.length / PER_PAGE);
  const [page, setPage] = useState(0);
  const visible = customers.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);

  return (
    <section className={styles.section}>
      <Photo name="testi-two-bg" className={styles.bg} />
      <div className={styles.shade} />
      <div className={`container ${styles.inner}`}>
        <FadeIn>
          <SectionHeading script="Testimonial" title="What Are Customer Says?" light />
        </FadeIn>

        <div key={page} className={styles.page}>
          {visible.map((c) => (
            <div key={c.name} className={styles.card}>
              <div className={styles.side}>
                <Photo name={c.img} className={styles.photo} />
                <Stars className={styles.stars} />
              </div>
              <div>
                <p>{customerQuote}</p>
                <h5>{c.name}</h5>
                <small>{c.date}</small>
              </div>
            </div>
          ))}
        </div>

        <Dots total={pageCount} current={page} onSelect={setPage} />
      </div>
    </section>
  );
}
