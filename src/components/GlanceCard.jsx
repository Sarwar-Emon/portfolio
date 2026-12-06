// The "At a glance" card at the top right of the page
import { profile, glance } from "../data/profile.js";
import { Icon } from "./Icons.jsx";

export default function GlanceCard() {
  return (
    <aside className="glance reveal" aria-label="At a glance">
      <div className="glance-head">
        <span className="avatar">
          {profile.photo
            ? <img src={profile.photo} alt={profile.name} />
            : profile.name.split(" ").map((w) => w[0]).join("")}
        </span>
        <div>
          <strong>{profile.name}</strong>
          <span>{profile.location}</span>
        </div>
      </div>
      <dl>
        {glance.map((g) => (
          <div key={g.label}>
            <dt>{g.label}</dt>
            <dd>{g.value}</dd>
          </div>
        ))}
      </dl>
      <a className="glance-link" href={profile.links.github} target="_blank" rel="noreferrer">
        {Icon.github} github.com/Sarwar-Emon {Icon.arrow}
      </a>
    </aside>
  );
}
