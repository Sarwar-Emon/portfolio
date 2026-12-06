// Section 05: Education, certifications, skills
import { education, certifications } from "../data/education.js";
import { skills } from "../data/skills.js";
import SectionHead from "./SectionHead.jsx";
import "../styles/education.css";

export default function Education() {
  return (
    <section id="education" className="section">
      <SectionHead num="05" kicker="Education & Skills" title="Learning" />
      <div className="edu-grid">
        {education.map((e) => (
          <article className="edu reveal" key={e.degree}>
            <span className="edu-period">{e.period}</span>
            <h3>{e.degree}</h3>
            <p className="edu-school">{e.school}</p>
            <p className="edu-place">{e.place}</p>
            <p className="edu-detail">{e.detail}</p>
          </article>
        ))}
      </div>

      <div className="two-col">
        <div className="reveal">
          <h4 className="sub">Certifications</h4>
          <ul className="certs">
            {certifications.map((c) => (
              <li key={c.name}>
                <span>{c.name}</span>
                <span className="muted">{c.issuer} · {c.year}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="reveal">
          <h4 className="sub">Skills</h4>
          <div className="skills">
            {Object.entries(skills).map(([group, list]) => (
              <div key={group}>
                <span className="skill-group">{group}</span>
                <div className="chips">
                  {list.map((s) => <span className="chip sm" key={s}>{s}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
