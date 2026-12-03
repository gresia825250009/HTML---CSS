import { useState } from "react";
import Photo from "../../components/common/Photo.jsx";
import PlayButton from "../../components/common/PlayButton.jsx";
import styles from "./VideoBanner.module.css";

export default function VideoBanner() {
  const [open, setOpen] = useState(false);

  return (
    <section className={styles.banner}>
      <Photo name="video" className={styles.bg} />
      <div className={styles.play}>
        <PlayButton onClick={() => setOpen(true)} />
      </div>

      {open && (
        <div className={styles.modal} onClick={() => setOpen(false)}>
          <div className={styles.frame} onClick={(e) => e.stopPropagation()}>
            <button className={styles.close} onClick={() => setOpen(false)} aria-label="Tutup">
              <i className="fa-solid fa-xmark" />
            </button>
            <iframe
              title="TripZap video"
              src="https://www.youtube.com/embed/cm40e1ChozE?autoplay=1"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </section>
  );
}
