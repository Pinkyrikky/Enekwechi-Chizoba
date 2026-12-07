import Hero from "./components/Hero";
import { About, Contact, Experience, Work } from "./components/Sections";

export default function App() {
  return (
    <>
      <nav aria-label="Main">
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a href="#experience">Experience</a>
        <a href="#contact">Contact</a>
      </nav>
      <Hero />
      <main>
        <Work />
        <About />
        <Experience />
      </main>
      <Contact />
    </>
  );
}
