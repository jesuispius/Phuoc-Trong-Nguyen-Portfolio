import { projects } from "../../data/content";
import SectionHead from "../SectionHead/SectionHead";
import Reveal from "../Reveal/Reveal";
import Tags from "../Tags/Tags";
import { renderRich } from "../../utils/richText";
import "./projects.css";

export default function Projects() {
  return (
    <section className="section-pad" id="projects">
      <div className="wrap">
        <SectionHead eyebrow={projects.eyebrow} heading={projects.heading} />
        <div className="projects">
          {projects.items.map((p) => (
            <Reveal as="article" className="project" key={p.no}>
              <div className="proj-no">{p.no}</div>
              <div className="proj-meta">
                <div className="proj-when">{p.when}</div>
                <div className="proj-context">{p.context}</div>
              </div>
              <div className="proj-body">
                <h3>{p.title}</h3>
                <p>{renderRich(p.desc)}</p>
                <Tags items={p.tags} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
