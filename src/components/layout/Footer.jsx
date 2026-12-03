import { Link } from "react-router-dom";
import Brand from "../common/Brand.jsx";
import FadeIn from "../common/FadeIn.jsx";
import Photo from "../common/Photo.jsx";
import { contactInfo, footerGallery, quickLinks, socialIcons } from "../../data/navigation.js";
import "../../styles/footer.css";

const noJump = (e) => e.preventDefault();

export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="container">
        <div className="row gy-4">
          <FadeIn className="col-lg-3 col-md-6">
            <Brand light />
            <p className="footer-about">
              Lorem ipsum dolor sit amet, consec tetur elit eiusmod tempor incididunt labore dolore magna aliqua consec
              tetur adipis cing elite
            </p>
            <div className="footer-socials">
              {socialIcons.map((icon) => (
                <a key={icon} href="#" onClick={noJump}>
                  <i className={`fa-brands ${icon}`} />
                </a>
              ))}
            </div>
          </FadeIn>

          <FadeIn className="col-lg-3 col-md-6" delay={100}>
            <h4>Quicklinks</h4>
            <ul className="footer-links">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn className="col-lg-3 col-md-6" delay={200}>
            <h4>Get In Touch</h4>
            <ul className="footer-contact">
              {contactInfo.map((c) => (
                <li key={c.label}>
                  <i className={c.icon} />
                  <div>
                    <strong>{c.label}</strong>
                    <span>{c.value}</span>
                  </div>
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn className="col-lg-3 col-md-6" delay={300}>
            <h4>Gallery</h4>
            <div className="footer-gallery">
              {footerGallery.map((name) => (
                <Photo key={name} name={name} className="footer-thumb" />
              ))}
            </div>
          </FadeIn>
        </div>

        <div className="footer-bottom">
          Boat Trip © {new Date().getFullYear()}. Boat All Rights Reserved By{" "}
          <a href="#" onClick={noJump}>
            Dream IT
          </a>
        </div>
      </div>
    </footer>
  );
}
