import { MotionConfig } from "framer-motion";
import Navbar from "./components/layout/Navbar.jsx";
import Footer from "./components/layout/Footer.jsx";
import Hero from "./components/sections/Hero.jsx";
import About from "./components/sections/About.jsx";
import NameBand from "./components/sections/NameBand.jsx";
import Skills from "./components/sections/Skills.jsx";
import Projects from "./components/sections/Projects.jsx";
import Journey from "./components/sections/Journey.jsx";
import GitHub from "./components/sections/GitHub.jsx";
import Contact from "./components/sections/Contact.jsx";

export default function App() {
  return (
    // reducedMotion="user": people who turn off animations in their
    // device settings get a calm version of the site automatically.
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <NameBand />
        <Skills />
        <Projects />
        <Journey />
        <GitHub />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
