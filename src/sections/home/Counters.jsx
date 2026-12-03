import useCountUp from "../../hooks/useCountUp.js";
import useOnScreen from "../../hooks/useOnScreen.js";
import { counters } from "../../data/home.js";
import styles from "./Counters.module.css";

function Stat({ value, label, run }) {
  const shown = useCountUp(value, run);
  return (
    <div className={styles.stat}>
      <h3>{shown}K +</h3>
      <p>{label}</p>
    </div>
  );
}

export default function Counters() {
  const [ref, seen] = useOnScreen(0.3);
  return (
    <section className={styles.band} ref={ref}>
      <div className={`container ${styles.row}`}>
        {counters.map((c) => (
          <Stat key={c.label} value={c.value} label={c.label} run={seen} />
        ))}
      </div>
    </section>
  );
}
