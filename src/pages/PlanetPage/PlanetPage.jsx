import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import PlanetSky from "../../components/Planet/PlanetSky";
import "./PlanetPage.css";

export default function PlanetPage({ title, background, tint, View, items, ...appearance }) {
  const [active, setActive] = useState(null);
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    function dismiss(event) {
      if (event.key === "Escape") {
        setExpanded(false);
        setActive(null);
      }
    }
    window.addEventListener("keydown", dismiss);
    return () => window.removeEventListener("keydown", dismiss);
  }, []);
  const radius = Math.max(...items.map(item => item.orbit));
  const aspect = window.innerWidth / window.innerHeight;
  const distance = Math.max(radius * 2.68, (radius + 1.55) * 2.2 / aspect);
  const elevation = aspect < 1 ? 1.25 : .63;
  return (
    <main className={items.length > 10 ? "universe section-page dense" : "universe section-page"} style={{ "--tint": tint }}>
      <Link to="/" className="back-link">← Back to Orbitfolio</Link>
      <h1 className="section-title">{title}</h1>
      <Canvas dpr={[1, 1.4]} camera={{
        position: [0, distance * Math.sin(elevation), distance * Math.cos(elevation)], fov: 50,
      }}>
        <color attach="background" args={[background]} />
        <ambientLight intensity={1.12} color={tint} />
        <directionalLight position={[-4, 8, 5]} intensity={2.15} />
        <pointLight intensity={22} color={tint} />
        <PlanetSky tint={tint} />
        <View {...appearance} items={items} active={active} select={setActive} />
        <OrbitControls enablePan={false} minDistance={6} maxDistance={Math.max(50, distance * 1.4)}
          enableDamping dampingFactor={.09} rotateSpeed={.65} />
      </Canvas>
      <div className="section-dock">
        {expanded && <div className="section-index glass">
          {items.map(item => item.url ?
            <a key={item.name} href={item.url} target="_blank" rel="noopener noreferrer">{item.name} ↗</a> :
            <button key={item.name} onClick={() => {setActive(item); setExpanded(false);}}>{item.name}</button>
          )}
        </div>}
        <button className="glass" aria-expanded={expanded} onClick={() => {setActive(null); setExpanded(!expanded);}}>
          {expanded ? "Close list" : active?.name || "View all " + items.length} <span>{expanded ? "−" : "+"}</span>
        </button>
      </div>
    </main>
  );
}
