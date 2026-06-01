import { about } from "../../data/content";
import SectionHead from "../SectionHead/SectionHead";
import Reveal from "../Reveal/Reveal";
import { renderRich } from "../../utils/richText";
import "./about.css";

export default function About() {
  return (
    <section className="section-pad" id="about">
      <div className="wrap">
        <SectionHead eyebrow={about.eyebrow} heading={about.heading} />
        <div className="about-grid">
          <div className="about-text">
            {about.paragraphs.map((p, i) => (
              <Reveal
                as="p"
                key={i}
                delay={p.delay}
                style={p.size ? { fontSize: `${p.size}px` } : undefined}
              >
                {renderRich(p.text)}
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
