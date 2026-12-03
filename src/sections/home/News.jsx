import FadeIn from "../../components/common/FadeIn.jsx";
import Photo from "../../components/common/Photo.jsx";
import SectionHeading from "../../components/common/SectionHeading.jsx";
import { featuredNews, latestNews } from "../../data/home.js";
import styles from "./News.module.css";

export default function News() {
  return (
    <section className="section-pad bg-grey" id="news">
      <div className="container">
        <FadeIn>
          <SectionHeading script="Blogs & News" title="Our Latest News Feed" />
        </FadeIn>
        <div className="row gy-4">
          <FadeIn from="left" className="col-lg-6">
            <div className={styles.featured}>
              <Photo name={featuredNews.img} />
              <div className={styles.featuredText}>
                <span>{featuredNews.tag}</span>
                <h3>{featuredNews.title}</h3>
              </div>
            </div>
          </FadeIn>

          <div className="col-lg-6">
            <div className="row gy-4">
              {latestNews.map((item, i) => (
                <FadeIn key={item.title} from="right" delay={i * 100} className="col-6">
                  <article className={styles.small}>
                    <div className={styles.thumb}>
                      <Photo name={item.img} />
                    </div>
                    <div className={styles.smallBody}>
                      <small>UNCATEGORIZED</small>
                      <h6>{item.title}</h6>
                    </div>
                  </article>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
