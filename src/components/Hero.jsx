// Top of the page: your name, title, buttons
import { profile } from "../data/profile.js";
import { Icon } from "./Icons.jsx";
import GlanceCard from "./GlanceCard.jsx";
import PhotoCard from "./PhotoCard.jsx";
import "../styles/hero.css";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-text">
        <p className="eyebrow reveal"><span className="pulse" />{profile.status}</p>
        <h1 className="reveal">
          {profile.name.split(" ")[0]}<br />
          <span className="italic">{profile.name.split(" ").slice(1).join(" ")}</span>
        </h1>
        <p className="role reveal">{profile.role}</p>
        <p className="lede reveal">{profile.tagline}</p>
        <div className="cta reveal">
          <a className="btn primary" href="#research">See my research</a>
          <a className="btn" href="#projects">View projects</a>
        </div>
        <div className="resumes reveal">
          {profile.resumes.filter((r) => r.file).map((r) => (
            <a key={r.label} className="resume-btn" href={r.file} target="_blank" rel="noreferrer">
              {Icon.download} {r.label}
            </a>
          ))}
        </div>
        <div className="socials reveal">
          <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub">{Icon.github}</a>
          <a href={profile.links.orcid} target="_blank" rel="noreferrer" aria-label="ORCID">{Icon.orcid}</a>
          <a href={profile.links.youtube} target="_blank" rel="noreferrer" aria-label="YouTube">{Icon.youtube}</a>
          {profile.links.linkedin && <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">{Icon.linkedin}</a>}
          <a href={`mailto:${profile.email}`} aria-label="Email">{Icon.mail}</a>
        </div>
      </div>
      {profile.photo ? <PhotoCard /> : <GlanceCard />}
    </section>
  );
}
