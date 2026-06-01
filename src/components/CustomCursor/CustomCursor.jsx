import { useEffect, useRef } from "react";
import { useMediaPrefs } from "../../hooks/useMediaPrefs";
import "./custom-cursor.css";

const HOVER_SELECTOR = "[data-cursor], a, button, .work-card, .tag, .soft-card";

/* Dot cursor + lagging radial glow that grows over interactive elements.
   Rendered only on fine pointers; touch devices keep the native cursor. */
export default function CustomCursor() {
  const dotRef = useRef(null);
  const glowRef = useRef(null);
  const { fine } = useMediaPrefs();

  useEffect(() => {
    if (!fine) return;
    const dot = dotRef.current;
    const glow = glowRef.current;
    if (!dot || !glow) return;

    let cx = window.innerWidth / 2;
    let cy = window.innerHeight / 2;
    let gx = cx;
    let gy = cy;
    let raf;

    const onMove = (e) => {
      cx = e.clientX;
      cy = e.clientY;
      dot.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    };
    const loop = () => {
      gx += (cx - gx) * 0.12;
      gy += (cy - gy) * 0.12;
      glow.style.transform = `translate(${gx}px, ${gy}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    loop();

    const onOver = (e) => {
      if (e.target.closest(HOVER_SELECTOR)) dot.classList.add("is-hover");
    };
    const onOut = (e) => {
      if (e.target.closest(HOVER_SELECTOR)) dot.classList.remove("is-hover");
    };
    const onWindowOut = (e) => {
      if (!e.relatedTarget) glow.style.opacity = "0";
    };
    const onWindowOver = () => {
      glow.style.opacity = "0.7";
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    window.addEventListener("mouseout", onWindowOut);
    window.addEventListener("mouseover", onWindowOver);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      window.removeEventListener("mouseout", onWindowOut);
      window.removeEventListener("mouseover", onWindowOver);
    };
  }, [fine]);

  if (!fine) return null;

  return (
    <>
      <div className="cursor-glow" ref={glowRef} aria-hidden="true" />
      <div className="cursor" ref={dotRef} aria-hidden="true" />
    </>
  );
}
