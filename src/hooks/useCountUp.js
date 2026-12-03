import { useEffect, useState } from "react";

export default function useCountUp(target, active, duration = 1800) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return undefined;
    let raf;
    const begin = performance.now();
    const step = (now) => {
      const t = Math.min((now - begin) / duration, 1);
      setValue(Math.floor(t * target));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, active, duration]);

  return value;
}
