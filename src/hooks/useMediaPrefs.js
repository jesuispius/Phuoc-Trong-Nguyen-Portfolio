import { useEffect, useState } from "react";

/* Reports environment capabilities used to gate motion-heavy effects.
   `fine`         -> precise hover-capable pointer (desktop)
   `reduceMotion` -> user prefers reduced motion                       */
export function useMediaPrefs() {
  const [prefs, setPrefs] = useState(() => read());

  useEffect(() => {
    const fineMq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefs(read());
    fineMq.addEventListener("change", update);
    motionMq.addEventListener("change", update);
    return () => {
      fineMq.removeEventListener("change", update);
      motionMq.removeEventListener("change", update);
    };
  }, []);

  return prefs;
}

function read() {
  if (typeof window === "undefined" || !window.matchMedia) {
    return { fine: false, reduceMotion: false };
  }
  return {
    fine: window.matchMedia("(hover: hover) and (pointer: fine)").matches,
    reduceMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  };
}
