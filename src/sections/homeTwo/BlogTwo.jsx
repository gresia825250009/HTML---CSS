import { useState } from "react";
import Dots from "../../components/common/Dots.jsx";
import Eyebrow from "../../components/common/Eyebrow.jsx";
import FadeIn from "../../components/common/FadeIn.jsx";
import Photo from "../../components/common/Photo.jsx";
import { articles } from "../../data/homeTwo.js";
import styles from "./BlogTwo.module.css";

const WINDOW = 3;

export default function BlogTwo() {
  const positions = articles.length - WINDOW + 1;
  const [start, setStart] = useState(0);

  return (
    <section className="section-pad">
      <div className="container">
        <FadeIn>
          <Eyebrow>Latest Blog</Eyebrow>
          <h2 className={styles.title}>Recent blog &amp; articles</h2>
        </FadeIn>

        <div className="row gy-4">
          {articles.slice(start, start + WINDOW).map((post) => (
            <div key={post.title} className={`col-lg-4 col-md-6 ${styles.enter}`}>
              <article className={styles.card}>
                <div className={styles.photo}>
                  <Photo name={post.img} alt={post.title} />
                </div>
                <div className={styles.body}>
                  <span className={styles.tag}>tripzap</span>
                  <h5>{post.title}</h5>
                  <a href="#" onClick={(e) => e.preventDefault()}>
                    Read More <i className="fa-solid fa-arrow-right" />
                  </a>
                </div>
              </article>
            </div>
          ))}
        </div>

        <Dots total={positions} current={start} onSelect={setStart} tone="dark" />
      </div>
    </section>
  );
}
