// The small line at the very bottom
import { profile } from "../data/profile.js";
import "../styles/footer.css";

export default function Footer() {
  return (
  <footer className="footer">
    <span>© {new Date().getFullYear()} {profile.name}</span>
    <span>Built with React + Vite</span>
  </footer>
  );
}
