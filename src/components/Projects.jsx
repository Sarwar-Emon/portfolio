// Section 03: Project cards with filter buttons
import { useState } from "react";
import { projects } from "../data/projects.js";
import { Icon } from "./Icons.jsx";
import SectionHead from "./SectionHead.jsx";
import "../styles/projects.css";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const types = ["All", ...new Set(projects.map((p) => p.type))];
  const list = projects.filter((p) => filter === "All" || p.type === filter);
  return (
    <section id="projects" className="section">
      <SectionHead num="03" kicker="Projects" title="Things I've built" />
      <div className="filters reveal">
        {types.map((t) => (
          <button key={t} className={t === filter ? "on" : ""} onClick={() => setFilter(t)}>
            {t}
          </button>
        ))}
      </div>
      <div className="proj-grid">
        {list.map((p, i) => (
          <article className="proj pop" key={filter + p.title} style={{ animationDelay: `${i * 60}ms` }}>
            {p.image && (
              <a className="proj-img" href={p.demo || p.github || p.image} target="_blank" rel="noreferrer">
                <img src={p.image} alt={`Screenshot of ${p.title}`} loading="lazy" />
              </a>
            )}
            <div className="proj-top">
              <span className="proj-type">{p.type}</span>
              {p.highlight && <span className="proj-hl">{p.highlight}</span>}
            </div>
            <h3>{p.title}</h3>
            <p className="proj-sub">{p.subtitle}</p>
            <p className="proj-desc">{p.description}</p>
            <ul className="tech">
              {p.tech.map((t) => <li key={t}>{t}</li>)}
            </ul>
            {(p.github || p.demo) && (
              <div className="proj-links">
                {p.github && <a href={p.github} target="_blank" rel="noreferrer">{Icon.github} Code</a>}
                {p.demo && <a className="live" href={p.demo} target="_blank" rel="noreferrer">Live demo {Icon.arrow}</a>}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
