// Section 02: Papers list with filter buttons
import { useMemo, useState } from "react";
import { profile } from "../data/profile.js";
import { publications } from "../data/publications.js";
import { STATUS } from "../data/navigation.js";
import SectionHead from "./SectionHead.jsx";
import "../styles/research.css";

export default function Research() {
  const [filter, setFilter] = useState("All");
  const tags = useMemo(
    () => ["All", ...new Set(publications.flatMap((p) => p.tags))],
    []
  );
  const list = publications.filter((p) => filter === "All" || p.tags.includes(filter));
  return (
    <section id="research" className="section">
      <SectionHead num="02" kicker="Research & Publications" title="Papers" />
      <div className="filters reveal" role="tablist">
        {tags.map((t) => (
          <button
            key={t}
            className={t === filter ? "on" : ""}
            onClick={() => setFilter(t)}
            role="tab"
            aria-selected={t === filter}
          >
            {t}
          </button>
        ))}
      </div>
      <ol className="pubs">
        {list.map((p, i) => (
          <li className="pub pop" key={filter + p.title} style={{ animationDelay: `${i * 60}ms` }}>
            <span className="pub-idx">{String(i + 1).padStart(2, "0")}</span>
            <div className="pub-body">
              <div className="pub-meta">
                <span className={`status s-${p.status}`}>{STATUS[p.status]}</span>
                <span className="venue">{p.venue}</span>
              </div>
              <h3>
                {p.link ? <a href={p.link} target="_blank" rel="noreferrer">{p.title}</a> : p.title}
              </h3>
              <p className="authors">
                {p.authors.map((a, j) => (
                  <span key={a}>
                    {a === profile.name ? <strong>{a}</strong> : a}
                    {j < p.authors.length - 1 ? ", " : ""}
                  </span>
                ))}
              </p>
            </div>
            <span className="pub-year">{p.year}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
