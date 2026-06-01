import { useEffect, useRef } from "react";
import { useMediaPrefs } from "./useMediaPrefs";

/* Magnetic pull: the element drifts toward the cursor while hovered.
   Only active on fine pointers with motion allowed. Attach the returned
   ref to the element. */
export function useMagnetic(strength = 0.32) {
  const ref = useRef(null);
  const { fine, reduceMotion } = useMediaPrefs();

  useEffect(() => {
    const el = ref.current;
    if (!el || !fine || reduceMotion) return;

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const mx = e.clientX - (r.left + r.width / 2);
      const my = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate(${mx * strength}px, ${my * strength}px)`;
    };
    const onLeave = () => {
      el.style.transform = "";
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      el.style.transform = "";
    };
  }, [fine, reduceMotion, strength]);

  return ref;
}
