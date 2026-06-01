import { useCallback } from "react";

/* Returns an onMouseMove handler that writes the cursor position into
   --mx / --my custom properties so a radial-gradient spotlight can follow
   the pointer inside a card. */
export function useSpotlight() {
  return useCallback((e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  }, []);
}
