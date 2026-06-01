import { skills } from "../../data/content";
import SectionHead from "../SectionHead/SectionHead";
import Reveal from "../Reveal/Reveal";
import "./skills.css";

export default function Skills() {
  return (
    <section className="section-pad" id="skills">
      <div className="wrap">
        <SectionHead eyebrow={skills.eyebrow} heading={skills.heading} />
        <div className="skill-tree">
          <div className="tree-root">
            <span className="tr-dot" /> {skills.root}
          </div>
          <div className="skills-grid">
            {skills.columns.map((col) => (
              <Reveal className="skill-col" key={col.title} delay={col.delay}>
                <h4>
                  <span className="n">▹</span> {col.title}
                </h4>
                <ul>
                  {col.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
