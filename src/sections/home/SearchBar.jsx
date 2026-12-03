import { useState } from "react";
import { boatMakes } from "../../data/home.js";
import styles from "./SearchBar.module.css";

const isoDate = (d) => d.toISOString().slice(0, 10);
const localToday = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return isoDate(d);
};

export default function SearchBar() {
  const today = localToday();
  const [form, setForm] = useState({ pickup: "", dropoff: "", make: "all" });
  const [message, setMessage] = useState("");

  const update = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => {
      const next = { ...prev, [field]: value };

      if (next.dropoff && next.pickup && next.dropoff < next.pickup) next.dropoff = "";
      return next;
    });
    setMessage("");
  };

  const submit = (e) => {
    e.preventDefault();
    if (!form.pickup || !form.dropoff) {
      setMessage("Please choose both pick-up and drop-off dates.");
    } else if (form.dropoff < form.pickup) {
      setMessage("Drop-off date must be on or after pick-up date.");
    } else {
      setMessage(`Showing available ${form.make === "all" ? "all makes" : form.make} for your selected dates.`);
    }
  };

  return (
    <div className={`container ${styles.wrap}`}>
      <form className={styles.box} onSubmit={submit}>
        <div className={styles.field}>
          <label htmlFor="pickupDate">Pick - Up Date:</label>
          <input id="pickupDate" type="date" min={today} value={form.pickup} onChange={update("pickup")} />
        </div>
        <div className={styles.field}>
          <label htmlFor="dropoffDate">Drop - Up Date:</label>
          <input id="dropoffDate" type="date" min={form.pickup || today} value={form.dropoff} onChange={update("dropoff")} />
        </div>
        <div className={styles.field}>
          <label htmlFor="make">Select Make</label>
          <select id="make" value={form.make} onChange={update("make")}>
            <option value="all">All Makes</option>
            {boatMakes.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </div>
        <button type="submit" className={styles.submit}>
          Search
        </button>
      </form>
      <p className={styles.message} role="status" aria-live="polite">
        {message}
      </p>
    </div>
  );
}
