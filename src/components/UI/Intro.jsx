import { Link } from "react-router-dom";
import { planets } from "../Planet/PlanetData";
import { FiUser, FiCode, FiLayers, FiBriefcase, FiAward, FiMail } from "react-icons/fi";
import "./Intro.css";

const icons = [FiUser, FiCode, FiLayers, FiBriefcase, FiAward, FiMail];

export default function Intro({ select }) {
  return (
    <>
      <header className="intro">
        <div className="wordmark">
          <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <circle cx="18" cy="18" r="11" stroke="currentColor" strokeWidth="2"/>
            <ellipse cx="18" cy="18" rx="18" ry="5" transform="rotate(-34 18 18)" stroke="#76ccff" strokeWidth="1.8"/>
            <circle cx="26" cy="6" r="2.8" fill="#76ccff"/>
          </svg>
          Orbitfolio
        </div>
        <h1>Hi, I’m <span>Abhirup</span></h1>
        <p>Full Stack Developer <i/> AI Enthusiast</p>
      </header>
      <footer className="explore">
        <p>Drag to rotate <i/> Scroll to zoom <i/> Select a planet</p>
        <nav aria-label="Portfolio">
          {planets.map(({ id, name, color }) => {
            const Icon = icons[id];
            return <Link key={id} onClick={event => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              select(name);
            }} to={"/" + name.toLowerCase()} style={{ "--accent": color }}>
              <Icon aria-hidden="true"/>{name}
            </Link>;
          })}
        </nav>
      </footer>
    </>
  );
}
