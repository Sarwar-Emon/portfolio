// Section 04: Work experience timeline
import { experience } from "../data/experience.js";
import SectionHead from "./SectionHead.jsx";
import "../styles/experience.css";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <SectionHead num="04" kicker="Experience" title="Where I've worked" />
      <ol className="timeline">
        {experience.map((e) => (
          <li className="reveal" key={e.role + e.org}>
            <span className="t-period">{e.period}</span>
            <div className="t-body">
              <h3>{e.role}</h3>
              <p className="t-org">{e.org} · {e.place}</p>
              <ul>{e.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
