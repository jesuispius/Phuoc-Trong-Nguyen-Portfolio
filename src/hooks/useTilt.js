import { useEffect, useRef } from "react";
import { useMediaPrefs } from "./useMediaPrefs";

/* Mouse-parallax for the hero: children carrying a `data-depth` attribute
   get --px / --py custom properties proportional to the cursor offset.
   Writing variables (rather than `transform`) lets the parallax compose
   with each layer's own base transform. Attach the returned ref to the
   container that wraps the depth layers. */
export function useTilt(magnitude = 12) {
  const ref = useRef(null);
  const { fine, reduceMotion } = useMediaPrefs();

  useEffect(() => {
    const tilt = ref.current;
    if (!tilt || !fine || reduceMotion) return;

    const layers = tilt.querySelectorAll("[data-depth]");
    let raf = null;
    let tx = 0;
    let ty = 0;

    const apply = () => {
      raf = null;
      layers.forEach((l) => {
        const d = parseFloat(l.getAttribute("data-depth")) || 0;
        l.style.setProperty("--px", `${(tx * d * magnitude).toFixed(2)}px`);
        l.style.setProperty("--py", `${(ty * d * magnitude).toFixed(2)}px`);
      });
    };

    const onMove = (e) => {
      const r = tilt.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2)));
      ty = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2)));
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
      layers.forEach((l) => {
        l.style.setProperty("--px", "0px");
        l.style.setProperty("--py", "0px");
      });
    };

    tilt.addEventListener("mousemove", onMove);
    tilt.addEventListener("mouseleave", onLeave);
    return () => {
      tilt.removeEventListener("mousemove", onMove);
      tilt.removeEventListener("mouseleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [fine, reduceMotion, magnitude]);

  return ref;
}
