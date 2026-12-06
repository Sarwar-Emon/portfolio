// Section 06: Contact box at the bottom
import { profile } from "../data/profile.js";
import { Icon } from "./Icons.jsx";
import "../styles/contact.css";

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="contact-card reveal">
        <span className="kicker"><span className="num">06</span>Contact</span>
        <h2>Let's work <span className="italic">together.</span></h2>
        <p>
          I'm looking for software engineering, AI/ML and research roles. If you're hiring,
          collaborating on trustworthy AI, or just have a question — my inbox is open.
        </p>
        <a className="btn primary big" href={`mailto:${profile.email}`}>{Icon.mail} {profile.email}</a>
        <div className="contact-links">
          <a href={profile.links.github} target="_blank" rel="noreferrer">{Icon.github} GitHub</a>
          <a href={profile.links.orcid} target="_blank" rel="noreferrer">{Icon.orcid} ORCID</a>
          <a href={profile.links.youtube} target="_blank" rel="noreferrer">{Icon.youtube} YouTube</a>
          {profile.links.linkedin && <a href={profile.links.linkedin} target="_blank" rel="noreferrer">{Icon.linkedin} LinkedIn</a>}
        </div>
      </div>
    </section>
  );
}
