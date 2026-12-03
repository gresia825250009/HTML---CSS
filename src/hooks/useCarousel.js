import { useCallback, useEffect, useState } from "react";

export default function useCarousel(total, interval = 6000) {
  const [index, setIndex] = useState(0);

  const go = useCallback((i) => setIndex(((i % total) + total) % total), [total]);
  const next = useCallback(() => setIndex((i) => (i + 1) % total), [total]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + total) % total), [total]);

  useEffect(() => {
    if (!interval) return undefined;
    const id = setInterval(next, interval);
    return () => clearInterval(id);
  }, [interval, next, index]);

  return { index, go, next, prev };
}
