import { useState } from "react";
import Button from "../../components/common/Button.jsx";
import { boatOptions } from "../../data/homeTwo.js";
import styles from "./BookingCard.module.css";

export default function BookingCard() {
  const [boat, setBoat] = useState(boatOptions[0]);
  const [booked, setBooked] = useState(false);

  const book = () => {
    setBooked(true);
    setTimeout(() => setBooked(false), 1800);
  };

  return (
    <div className={styles.card}>
      <h4>Book For Activities</h4>
      <select value={boat} onChange={(e) => setBoat(e.target.value)}>
        {boatOptions.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      <Button block onClick={book}>
        {booked ? `Booking: ${boat}` : "Start Booking"}
      </Button>
    </div>
  );
}
