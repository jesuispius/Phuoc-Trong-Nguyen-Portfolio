import { education } from "../../data/content";
import SectionHead from "../SectionHead/SectionHead";
import Reveal from "../Reveal/Reveal";
import "./education.css";

export default function Education() {
  return (
    <section className="section-pad" id="education">
      <div className="wrap">
        <SectionHead eyebrow={education.eyebrow} heading={education.heading} />
        <div className="edu-grid">
          {education.schools.map((s, i) => (
            <Reveal as="article" className="edu" key={i} delay={i % 2}>
              <div className="edu-when">{s.when}</div>
              <div>
                <h3>{s.school}</h3>
                <div className="degree">{s.degree}</div>
                {s.honor && <div className="honor">{s.honor}</div>}
              </div>
              <div className="gpa">
                {s.gpa}
                <small>GPA / 4.0</small>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
