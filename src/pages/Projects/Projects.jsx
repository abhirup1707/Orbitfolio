import { useState, useEffect, useRef } from "react";
import { FiArrowUpRight, FiX } from "react-icons/fi";
import { Link } from "react-router-dom";
import { Canvas } from "@react-three/fiber";
import PlanetSky from "../../components/Planet/PlanetSky";
import { OrbitControls } from "@react-three/drei";
import ProjectView from "../../components/Planet/ProjectView";
import { projects } from "../../data/projects";
import "./Projects.css";

export default function Projects() {
  const [project, preview] = useState(null);
  const list = useRef(null);
  useEffect(() => {
    function close(event) {
      if (event.key === "Escape") {
        preview(null);
        list.current.open = false;
      }
    }
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  const portrait = window.innerWidth < window.innerHeight;
  return (
    <main className="universe">
      <Link to="/" className="back-link">← Back to Orbitfolio</Link>
      <header className="project-heading"><h1>Projects</h1></header>
      <Canvas dpr={[1, 1.4]} camera={{ position: portrait ? [0, Math.max(39, 25 * window.innerHeight / window.innerWidth), 11] : [0, 18, 22], fov: 50 }}>
        <ambientLight intensity={1.15} color="#d9e0ff" />
        <directionalLight position={[-5, 8, 4]} intensity={2.1} />
        <PlanetSky tint="#c6dbff" />
        <ProjectView preview={preview} />
        <OrbitControls enablePan={false} minDistance={8} maxDistance={75} enableDamping />
      </Canvas>
      <details ref={list} className="project-list" onToggle={e => { if (e.currentTarget.open) preview(null); }}>
        <summary>Project list · {projects.length}</summary>
        <div>
          {projects.map(item => (
            <button key={item.name} onClick={() => { list.current.open = false; preview(item); }}>
              <img src={item.icon} alt="" />{item.name}
            </button>
          ))}
        </div>
      </details>
      {project && <aside className="preview glass" key={project.name} aria-live="polite">
        <button aria-label="Close preview" onClick={() => preview(null)}><FiX /></button>
        <h2><img src={project.icon} alt="" />{project.name}</h2>
        <p>{project.description}</p>
        <div>{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        {(project.url || project.source) &&
          <a className="demo-link" href={project.url || project.source} target="_blank" rel="noopener noreferrer">
            {project.url ? "Live demo" : "View source"} <FiArrowUpRight />
          </a>}
      </aside>}
    </main>
  );
}
