import { contact, profile } from "../../data/content";
import Reveal from "../Reveal/Reveal";
import { useMagnetic } from "../../hooks/useMagnetic";
import "./contact.css";

export default function Contact() {
  const mailHref = `mailto:${profile.email}`;
  const sayHelloRef = useMagnetic();
  const buttonRef = useMagnetic();

  return (
    <section className="contact" id="contact">
      <div className="glow-blob" />
      <div className="wrap">
        <Reveal as="span" className="eyebrow" style={{ justifyContent: "center" }}>
          {contact.eyebrow}
        </Reveal>
        <Reveal as="h2" delay={1}>
          <a ref={sayHelloRef} href={mailHref} data-cursor>
            {contact.cta}
          </a>
        </Reveal>
        <Reveal as="p" className="sub" delay={2}>
          {contact.sub}
        </Reveal>
        <Reveal className="contact-actions" delay={2}>
          <a ref={buttonRef} className="btn btn-primary" href={mailHref} data-cursor>
            {contact.button}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
