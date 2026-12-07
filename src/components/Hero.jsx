import { useEffect, useRef } from "react";
import Matter from "matter-js";
import portrait from "../assets/images/portrait-smile.webp";
import { sweets } from "../data";

const { Bodies, Body, Composite, Constraint, Engine, Vertices } = Matter;

// Outline of the portrait as shares of the image's width and height, so sweets bounce off it.
const HEAD = [[0.505, 0.05], [0.61, 0.12], [0.652, 0.28], [0.675, 0.44], [0.36, 0.43], [0.368, 0.31], [0.406, 0.16]];
const TORSO = [[0.3, 0.44], [0.735, 0.44], [0.828, 0.6], [0.893, 0.7], [0.874, 0.87], [0.8, 1], [0.276, 1], [0.21, 0.73], [0.23, 0.52]];

function solid(points, box) {
  const corners = points.map(([x, y]) => ({ x: box.x + x * box.w, y: box.y + y * box.h }));
  const centre = Vertices.centre(corners);
  return Bodies.fromVertices(centre.x, centre.y, [corners], { isStatic: true, friction: 0.05 });
}

/** Runs the physics inside `stage` and moves the sweet elements. Returns its controls. */
function play(stage, photo, elements) {
  const w = stage.clientWidth;
  const h = stage.clientHeight;
  const engine = Engine.create();
  const wall = { isStatic: true };
  Composite.add(engine.world, [
    Bodies.rectangle(w / 2, h + 200, w + 800, 400, wall),
    Bodies.rectangle(-200, h / 2, 400, h * 8, wall),
    Bodies.rectangle(w + 200, h / 2, 400, h * 8, wall),
  ]);
  const outer = stage.getBoundingClientRect();
  const inner = photo.getBoundingClientRect();
  const box = { x: inner.left - outer.left, y: inner.top - outer.top, w: inner.width, h: inner.height };
  Composite.add(engine.world, [solid(HEAD, box), solid(TORSO, box)]);

  const bodies = elements.map((el, i) => {
    const ew = el.offsetWidth;
    const eh = el.offsetHeight;
    // alternate sides so the pile is even, and fall in one after another
    const x = w * (i % 2 ? 0.62 + 0.3 * ((i * 0.37) % 1) : 0.08 + 0.3 * ((i * 0.37) % 1));
    const body = Bodies.rectangle(x, -80 - i * 95, ew, eh, {
      chamfer: { radius: eh / 2 - 0.5 },
      restitution: 0.55,
      friction: 0.3,
      frictionAir: 0.008,
      angle: (i % 5) * 0.25 - 0.5,
    });
    return body;
  });
  Composite.add(engine.world, bodies);

  const draw = () =>
    bodies.forEach((b, i) => {
      const el = elements[i];
      el.style.transform = `translate(${b.position.x - el.offsetWidth / 2}px, ${b.position.y - el.offsetHeight / 2}px) rotate(${b.angle}rad)`;
      el.style.visibility = "visible";
    });
  const step = () => {
    bodies.forEach((b) => {
      if (b.speed > 38) Body.setSpeed(b, 38);
      if (b.position.y > h + 60 || b.position.x < -60 || b.position.x > w + 60) {
        Body.setPosition(b, { x: w * 0.15, y: -80 });
        Body.setVelocity(b, { x: 0, y: 0 });
      }
    });
    Engine.update(engine, 1000 / 60);
  };

  // Without motion, show the sweets already landed.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    for (let i = 0; i < 500; i++) step();
  }
  draw();

  let frame = 0;
  let last = 0;
  let owed = 0;
  const loop = (time) => {
    owed = Math.min(owed + (time - (last || time)), 50);
    last = time;
    for (; owed >= 1000 / 60; owed -= 1000 / 60) step();
    draw();
    frame = requestAnimationFrame(loop);
  };
  const seen = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    last = 0;
    if (entry.isIntersecting) frame = requestAnimationFrame(loop);
  });
  seen.observe(stage);

  // Grab and throw
  const point = (e) => {
    const r = stage.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const quit = new AbortController();
  elements.forEach((el, i) => {
    let grip = null;
    const on = (type, fn) => el.addEventListener(type, fn, { signal: quit.signal });
    const drop = () => {
      if (grip) Composite.remove(engine.world, grip);
      grip = null;
    };
    on("pointerdown", (e) => {
      if (e.button) return;
      e.preventDefault();
      drop();
      el.setPointerCapture(e.pointerId);
      const p = point(e);
      const b = bodies[i];
      grip = Constraint.create({
        pointA: p,
        bodyB: b,
        pointB: { x: p.x - b.position.x, y: p.y - b.position.y },
        length: 0,
        stiffness: 0.15,
        damping: 0.1,
      });
      Composite.add(engine.world, grip);
    });
    on("pointermove", (e) => {
      if (grip) grip.pointA = point(e);
    });
    on("pointerup", drop);
    on("pointercancel", drop);
  });

  return {
    toss: () =>
      bodies.forEach((b) => {
        Body.setVelocity(b, { x: (Math.random() - 0.5) * 22, y: -14 - Math.random() * 12 });
        Body.setAngularVelocity(b, (Math.random() - 0.5) * 0.3);
      }),
    stop: () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      quit.abort();
      Engine.clear(engine);
    },
  };
}

export default function Hero() {
  const stage = useRef(null);
  const photo = useRef(null);
  const game = useRef(null);

  useEffect(() => {
    let gone = false;
    let width = 0;
    const start = () => {
      game.current?.stop();
      // small screens hide some sweets in the CSS
      const shown = [...stage.current.querySelectorAll(".sweet")].filter((el) => el.offsetWidth);
      game.current = play(stage.current, photo.current, shown);
    };
    // Phones change height as the address bar hides, so only a new width starts again.
    const resized = new ResizeObserver(() => {
      if (stage.current.clientWidth === width) return;
      width = stage.current.clientWidth;
      start();
    });
    document.fonts.ready.then(() => {
      if (!gone) resized.observe(stage.current);
    });
    return () => {
      gone = true;
      resized.disconnect();
      game.current?.stop();
      game.current = null;
    };
  }, []);

  return (
    <header className="hero" id="top" ref={stage}>
      <div className="hello">
        <h1>Hi, I&apos;m Chizoba</h1>
        <div className="intro">
          <p>I design and build websites in Abuja, Nigeria, with everything you see falling on me.</p>
          <div className="actions">
            <a className="button" href="#work">See my work</a>
            <a className="button light" href="#contact">Hire me</a>
          </div>
        </div>
        <button className="button light toss" type="button" onClick={() => game.current?.toss()}>
          Toss them up
        </button>
      </div>
      <img
        className="portrait"
        ref={photo}
        src={portrait}
        width="1200"
        height="1141"
        alt="Chizoba Enekwechi, smiling with arms folded"
      />
      <ul aria-label="Skills">
        {sweets.map((s) => (
          <li key={s.label} className={`sweet ${s.colour} ${s.round ? "round" : ""} ${s.big ? "big" : ""}`}>
            {s.label}
          </li>
        ))}
      </ul>
    </header>
  );
}
