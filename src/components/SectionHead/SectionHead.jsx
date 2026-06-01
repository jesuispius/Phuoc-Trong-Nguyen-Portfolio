import Reveal from "../Reveal/Reveal";
import { renderRich } from "../../utils/richText";

/* Reusable section header: a mono eyebrow label + a large display heading
   (with inline rich-text markup), wrapped in a scroll reveal. */
export default function SectionHead({ eyebrow, heading }) {
  return (
    <Reveal className="section-head">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{renderRich(heading)}</h2>
    </Reveal>
  );
}
