import { profile } from "../../data/content";
import { useTilt } from "../../hooks/useTilt";
import { useGreeting } from "../../hooks/useGreeting";
import portrait from "../../assets/portrait.png";
import "./hero.css";

export default function Hero() {
  const tiltRef = useTilt(12);
  const { word, flipping } = useGreeting(profile.greetings);

  return (
    <header className="hero" id="top">
      <div className="hero-grid-lines" />

      <div className="hero-editorial" ref={tiltRef}>
        <div className="he-portrait" data-depth="-0.4">
          <div className="figure-glow" aria-hidden="true" />
          <div className="stage-scrim" aria-hidden="true" />
          <div className="portrait-wrap">
            <img className="portrait-photo" src={portrait} alt={profile.name} />
          </div>
        </div>

        <div className="he-namewrap" data-depth="0.4">
          <p className="hero-greet">
            <span className={`greet${flipping ? " flip" : ""}`}>{word}</span>
          </p>
          <h1 className="he-name">
            <span className="hn-top">{profile.firstName}</span>
            <span className="hn-bottom">{profile.lastName}</span>
          </h1>
        </div>
      </div>
    </header>
  );
}
