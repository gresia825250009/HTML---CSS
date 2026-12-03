export default function Stars({ className = "", children }) {
  return (
    <div className={className}>
      {Array.from({ length: 5 }, (_, i) => (
        <i key={i} className="fa-solid fa-star" />
      ))}
      {children}
    </div>
  );
}
