import { marquee } from "../../data/content";
import "./marquee.css";

/* Infinite skills ribbon. The list is rendered twice so the CSS
   translateX(-50%) loop appears seamless. */
export default function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((word, i) => (
          <span key={`${word}-${i}`}>{word}</span>
        ))}
      </div>
    </div>
  );
}
