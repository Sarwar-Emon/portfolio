// The menu bar at the top (logo, links, dark-mode button)
import { useState } from "react";
import { profile } from "../data/profile.js";
import { NAV } from "../data/navigation.js";
import { Icon } from "./Icons.jsx";
import useActiveSection from "../hooks/useActiveSection.js";
import useTheme from "../hooks/useTheme.js";
import "../styles/navbar.css";

export default function Navbar() {
  const active = useActiveSection();
  const [theme, toggleTheme] = useTheme();
  const [menu, setMenu] = useState(false);

  return (
  <nav className="nav">
    <a href="#top" className="logo">
      {profile.name.split(" ").map((w) => w[0]).join("")}
      <span>.</span>
    </a>
    <ul className={menu ? "open" : ""}>
      {NAV.map(([id, label]) => (
        <li key={id}>
          <a href={`#${id}`} className={active === id ? "active" : ""} onClick={() => setMenu(false)}>
            {label}
          </a>
        </li>
      ))}
    </ul>
    <div className="nav-right">
      <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle dark mode">
        {theme === "dark" ? Icon.sun : Icon.moon}
      </button>
      <button className="icon-btn menu-btn" onClick={() => setMenu((m) => !m)} aria-label="Menu">
        <span /><span />
      </button>
    </div>
  </nav>
  );
}
