import { useEffect, useRef, useState } from "react";

/* Scroll-reveal: returns a ref to attach to the target and a boolean
   that flips true (once) when the element scrolls into view. Honors
   prefers-reduced-motion by revealing immediately. */
export function useReveal(options = {}) {
  const { rootMargin = "0px 0px -10% 0px", threshold = 0.12 } = options;
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            setShown(true);
            obs.unobserve(en.target);
          }
        });
      },
      { rootMargin, threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [rootMargin, threshold]);

  return [ref, shown];
}
