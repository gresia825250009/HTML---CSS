import FadeIn from "../components/common/FadeIn.jsx";
import PageBanner from "../components/common/PageBanner.jsx";
import Photo from "../components/common/Photo.jsx";
import SectionHeading from "../components/common/SectionHeading.jsx";
import { featuredNews, latestNews } from "../data/home.js";
import { blogPosts } from "../data/pages.js";
import styles from "./InnerPages.module.css";

const noJump = (e) => e.preventDefault();

export default function BlogPage() {
  return (
    <>
      <PageBanner title="Our Blog" img="hero-two-2" />

      <section className="section-pad">
        <div className="container">
          <div className="row gy-4">
            {blogPosts.map((post, i) => (
              <FadeIn key={i} delay={(i % 3) * 100} className="col-lg-4 col-md-6">
                <article className={styles.postCard}>
                  <div className={styles.postPhoto}>
                    <Photo name={post.img} alt={post.title} />
                  </div>
                  <div className={styles.postBody}>
                    <span className={styles.postTag}>tripzap</span>
                    <h5>{post.title}</h5>
                    <a href="#" onClick={noJump}>
                      Read More <i className="fa-solid fa-arrow-right" />
                    </a>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-soft">
        <div className="container">
          <FadeIn>
            <SectionHeading script="Blogs & News" title="Our Latest News Feed" />
          </FadeIn>
          <div className="row gy-4">
            <FadeIn className="col-lg-6">
              <div className={styles.featured}>
                <Photo name={featuredNews.img} alt={featuredNews.title} className={styles.featuredPhoto} />
                <div className={styles.featuredText}>
                  <small>{featuredNews.tag}</small>
                  <h4>{featuredNews.title}</h4>
                </div>
              </div>
            </FadeIn>
            <div className="col-lg-6">
              <div className="row gy-4">
                {latestNews.map((news, i) => (
                  <FadeIn key={news.img} delay={i * 100} className="col-6">
                    <article className={styles.miniCard}>
                      <div className={styles.miniPhoto}>
                        <Photo name={news.img} alt={news.title} />
                      </div>
                      <div className={styles.miniBody}>
                        <span>Uncategorized</span>
                        <h6>{news.title}</h6>
                      </div>
                    </article>
                  </FadeIn>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
