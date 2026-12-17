import Atmosphere from "./Atmosphere";
import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, useTexture } from "@react-three/drei";
import { projects } from "../../data/projects";
import OrbitRing from "../Orbit/OrbitRing";

const rings = [...new Set(projects.map(project => project.orbit))];
const layout = rings.flatMap((orbit, ring) => {
  const moons = projects.filter(project => project.orbit === orbit);
  return moons.map((project, index) => ({
    ...project,
    phase: index * 2 * Math.PI / moons.length + Math.PI * (ring % 2 ? -0.5 : 0.5),
  }));
});

export default function ProjectView({ preview }) {
  const moons = useRef([]);
  const time = useRef(0);
  const [hovered, setHovered] = useState(null);
  const [planet, moon] = useTexture(["/planet-textures/projects.jpg", "/moon-textures/blue-moon.jpg"]);

  function show(index) {
    setHovered(layout[index].name);
    preview(layout[index]);
  }

  useFrame((_, delta) => {
    if (!hovered) time.current += Math.min(delta, 0.05);
    layout.forEach(({ orbit, phase, speed }, index) => {
      const angle = phase + time.current * speed;
      moons.current[index].position.set(Math.cos(angle) * orbit, 0, Math.sin(angle) * orbit);
    });
  });

  return (
    <>
      <mesh>
        <sphereGeometry args={[1.7, 48, 32]} />
        <meshStandardMaterial map={planet} emissive="#0b3389" emissiveIntensity={0.4} />
      </mesh>
      <Atmosphere radius={1.7} color="#69d6ff" />
      {rings.map(radius => <OrbitRing key={radius} radius={radius} />)}
      {layout.map(({ name, icon, size, url }, index) => (
        <group key={name} ref={node => { moons.current[index] = node; }}>
          <mesh scale={size}
            onClick={event => {
              event.stopPropagation();
              if (event.delta >= 6) return;
              if (url && event.pointerType === "mouse") window.open(url, "_blank", "noopener,noreferrer");
              else preview(layout[index]);
            }}>
            <sphereGeometry args={[0.85, 32, 24]} />
            <meshStandardMaterial map={moon} emissive="#3076ff" emissiveIntensity={hovered === name ? 0.6 : 0.14} />
          </mesh>
          <Html center zIndexRange={[30, 1]}>
            <a className="moon-link" href={url} target="_blank" rel="noopener noreferrer"
              tabIndex={0} role={url ? undefined : "button"}
              onPointerEnter={event => { if (event.pointerType === "mouse") show(index); }}
              onPointerDown={event => { if (event.pointerType !== "mouse") preview(layout[index]); }} onPointerLeave={() => setHovered(null)}
              onFocus={() => show(index)} onBlur={() => setHovered(null)}
              onKeyDown={event => { if (!url && event.key === "Enter") preview(layout[index]); }}
              onClick={event => {
                if (window.matchMedia("(hover: none)").matches || !url) {
                  event.preventDefault();
                  preview(layout[index]);
                }
              }}>
              <img src={icon} alt="" draggable={false} />
              <span>{name}{url && " ↗"}</span>
            </a>
          </Html>
        </group>
      ))}
    </>
  );
}
