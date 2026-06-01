import CustomCursor from "./components/CustomCursor/CustomCursor";
import Nav from "./components/Nav/Nav";
import Hero from "./components/Hero/Hero";
import Marquee from "./components/Marquee/Marquee";
import About from "./components/About/About";
import Experience from "./components/Experience/Experience";
import Work from "./components/Work/Work";
import Projects from "./components/Projects/Projects";
import Skills from "./components/Skills/Skills";
import SoftSkills from "./components/SoftSkills/SoftSkills";
import Education from "./components/Education/Education";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import { useSmoothAnchors } from "./hooks/useSmoothAnchors";

export default function App() {
  useSmoothAnchors();

  return (
    <>
      <CustomCursor />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Work />
        <Projects />
        <Skills />
        <SoftSkills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
