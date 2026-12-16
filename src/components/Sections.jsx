import { useState } from "react";
import thinking from "../assets/images/portrait-thinking.webp";
import { contacts, experience, projects, skills, thoughts } from "../data";

const external = (href) =>
  href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};

export function Work() {
  return (
    <section className="work" id="work">
      <h2>Things I&apos;ve made</h2>
      {projects.map((p, i) => (
        <article className={p.colour} key={p.title} style={{ "--i": i }}>
          <div className="about-it">
            <h3>{p.title}</h3>
            <p className="lead">{p.description}</p>
            <p>{p.impact}</p>
            <p className="tech">{p.technologies.join(", ")}</p>
            {p.link && (
              <a className="button light" href={p.link} {...external(p.link)} aria-label={`Visit ${p.title}`}>
                Visit site
              </a>
            )}
            {p.status && <p className="status">{p.status}</p>}
          </div>
          {/* .screen crops the browser bar and taskbar out of the older screenshots; "clean" ones are already the right shape */}
          <div className="screen">
            <img src={p.image} alt={`Screenshot of ${p.title}`} loading="lazy" className={p.clean ? "clean" : undefined} width={p.clean ? 1900 : 1920} height={p.clean ? 822 : 1080} />
          </div>
        </article>
      ))}
    </section>
  );
}

export function About() {
  const [n, setN] = useState(0);
  return (
    <section className="about" id="about">
      <div className="thinker">
        <button
          className="thought"
          type="button"
          onClick={() => setN((n + 1) % thoughts.length)}
          aria-label={`${thoughts[n]}. Show the next thought`}
        >
          <span key={n}>{thoughts[n]}</span>
        </button>
        <img src={thinking} alt="Chizoba thinking, a finger on one cheek" loading="lazy" width="1200" height="1131" />
      </div>
      <div className="words">
        <h2>What goes on in my head</h2>
        <p className="lead">
          I&apos;m a web developer passionate about building modern, responsive and high-performing applications.
        </p>
        <p>
          I specialize in JavaScript, TypeScript, React and Next.js, and I care about seamless user experiences
          and clean, maintainable code. I enjoy turning complex problems into elegant solutions.
        </p>
        <dl>
          {skills.map(([group, list]) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>{list}</dd>
            </div>
          ))}
        </dl>
        <a className="button" href="/Enekwechi-chizoba-cv.pdf" download="Chizoba_Enekwechi_CV.pdf">
          Download my CV
        </a>
      </div>
    </section>
  );
}

export function Experience() {
  const steps = [...experience].reverse();
  return (
    <section className="experience" id="experience">
      <h2>How I got here, one step at a time</h2>
      <ol>
        {steps.map((e, i) => (
          <li key={e.place} style={{ "--step": i }}>
            <p className="dates">{e.dates}</p>
            <h3>{e.place}</h3>
            <p className="lead">{e.role}</p>
            <p>{e.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Contact() {
  return (
    <footer className="contact" id="contact">
      <h2>Come and say hello</h2>
      <p className="lead">I&apos;d be happy to collaborate and work alongside your team.</p>
      <ul>
        {contacts.map(([label, text, href]) => (
          <li key={label}>
            <a href={href} {...external(href)}>
              <span>{label}</span>
              {text}
            </a>
          </li>
        ))}
      </ul>
      <p className="copyright">© {new Date().getFullYear()} Chizoba Enekwechi</p>
    </footer>
  );
}
