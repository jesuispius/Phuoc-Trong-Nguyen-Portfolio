import { experience } from "../../data/content";
import SectionHead from "../SectionHead/SectionHead";
import Reveal from "../Reveal/Reveal";
import Tags from "../Tags/Tags";
import { renderRich } from "../../utils/richText";
import "./experience.css";

export default function Experience() {
  return (
    <section className="section-pad" id="experience">
      <div className="wrap">
        <SectionHead eyebrow={experience.eyebrow} heading={experience.heading} />
        <div className="timeline">
          {experience.jobs.map((job, i) => (
            <Reveal as="article" className="job" key={i}>
              <div className="job-meta">
                <div className="job-when">
                  {job.now && <span className="now">● Now</span>}
                  {job.now ? " · " : ""}
                  {job.when}
                </div>
                <div className="job-place">{job.place}</div>
              </div>
              <div className="job-body">
                <h3 className="job-role">
                  {job.role} <span className="at">{job.at}</span>
                </h3>
                <ul>
                  {job.bullets.map((b, j) => (
                    <li key={j}>{renderRich(b)}</li>
                  ))}
                </ul>
                <Tags items={job.tags} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
