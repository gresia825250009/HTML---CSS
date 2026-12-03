import { useState } from "react";
import FadeIn from "../components/common/FadeIn.jsx";
import PageBanner from "../components/common/PageBanner.jsx";
import SectionHeading from "../components/common/SectionHeading.jsx";
import styles from "./InnerPages.module.css";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    e.target.reset();
  };

  return (
    <>
      <PageBanner title="Contact" img="hero1" />
      <section className="section-pad">
        <div className="container">
          <FadeIn>
            <SectionHeading script="Contact" title="Send Your Message" />
          </FadeIn>
          <div className="row gy-5 align-items-center">
            <FadeIn className="col-lg-6">
              <h3 className={styles.formTitle}>Contact form</h3>
              <form onSubmit={handleSubmit}>
                <div className="row gy-3">
                  <div className="col-md-6">
                    <input className={styles.input} type="text" placeholder="Name" required />
                  </div>
                  <div className="col-md-6">
                    <input className={styles.input} type="email" placeholder="Email" required />
                  </div>
                </div>
                <div className="mt-3">
                  <input className={styles.input} type="text" placeholder="Subject" required />
                </div>
                <div className="mt-3">
                  <textarea className={styles.textarea} rows={5} placeholder="Message" required />
                </div>
                <button type="submit" className={styles.submit}>
                  Submit Message
                </button>
                {sent && <p className={styles.thanks}>Thanks! Your message has been sent.</p>}
              </form>
            </FadeIn>

            <FadeIn className="col-lg-6" delay={150}>
              <div className={styles.map}>
                <iframe
                  title="Location map"
                  src="https://www.google.com/maps?q=London+Eye&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
