import { work } from "../../data/content";
import SectionHead from "../SectionHead/SectionHead";
import Reveal from "../Reveal/Reveal";
import Tags from "../Tags/Tags";
import { useSpotlight } from "../../hooks/useSpotlight";
import "./work.css";

export default function Work() {
  const onMove = useSpotlight();
  return (
    <section className="section-pad" id="work">
      <div className="wrap">
        <SectionHead eyebrow={work.eyebrow} heading={work.heading} />
        <div className="work-grid">
          {work.cards.map((card, i) => (
            <Reveal
              as="article"
              className="work-card"
              key={card.no}
              delay={i % 2 === 1 ? 1 : 0}
              onMouseMove={onMove}
            >
              <div className="wc-no">{card.no}</div>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
              <Tags items={card.tags} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
