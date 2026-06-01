import { softSkills } from "../../data/content";
import SectionHead from "../SectionHead/SectionHead";
import Reveal from "../Reveal/Reveal";
import "./soft-skills.css";

export default function SoftSkills() {
  return (
    <section className="section-pad" id="soft-skills">
      <div className="wrap">
        <SectionHead eyebrow={softSkills.eyebrow} heading={softSkills.heading} />
        <div className="soft-grid">
          {softSkills.cards.map((card, i) => (
            <Reveal as="article" className="soft-card" key={card.no} delay={i % 3}>
              <div className="sc-top">
                <span className="sc-no">{card.no}</span>
                <span className="sc-dot" />
              </div>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
