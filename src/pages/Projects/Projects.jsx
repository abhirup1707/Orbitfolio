import { Link } from "react-router-dom";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import ProjectView from "../../components/Planet/ProjectView";
import { projects } from "../../data/projects";
import "./Projects.css";

export default function Projects() {
  const portrait = window.innerWidth < window.innerHeight;
  return (
    <main className="universe">
      <Link to="/" className="back-link">← Back to Orbitfolio</Link>
      <header className="project-heading"><h1>Projects</h1></header>
      <Canvas dpr={[1, 1.4]} camera={{ position: portrait ? [0, Math.max(39, 25 * window.innerHeight / window.innerWidth), 11] : [0, 18, 22], fov: 50 }}>
        <ambientLight intensity={1.15} color="#d9e0ff" />
        <directionalLight position={[-5, 8, 4]} intensity={2.1} />
        <Stars radius={250} depth={80} count={8500} factor={6} fade />
        <ProjectView />
        <OrbitControls enablePan={false} minDistance={8} maxDistance={75} enableDamping />
      </Canvas>
      <details className="project-list">
        <summary>Project list · {projects.length}</summary>
        <div>
          {projects.map(({name, url, icon}) => (
            <a key={name} href={url} target="_blank" rel="noopener noreferrer">
              <img src={icon} alt="" />{name}{url && " ↗"}
            </a>
          ))}
        </div>
      </details>
    </main>
  );
}
