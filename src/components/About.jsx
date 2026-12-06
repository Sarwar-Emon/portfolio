// Section 01: About me + numbers
import { profile, interests, stats } from "../data/profile.js";
import SectionHead from "./SectionHead.jsx";
import "../styles/about.css";

export default function About() {
  return (
    <section id="about" className="section">
      <SectionHead num="01" kicker="About" title="Who I am & what I do" />
      <div className="about-grid">
        <div className="about-text reveal">
          {profile.about.map((p, i) => <p key={i}>{p}</p>)}
          <div className="chips">
            {interests.map((t) => <span className="chip" key={t}>{t}</span>)}
          </div>
        </div>
        <dl className="stats reveal">
          {stats.map((s) => (
            <div key={s.label}>
              <dt>{s.value}</dt>
              <dd>{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}