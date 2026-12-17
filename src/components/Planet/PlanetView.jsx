import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, useTexture } from "@react-three/drei";
import Atmosphere from "./Atmosphere";
import OrbitRing from "../Orbit/OrbitRing";

export default function PlanetView({ items, active, select, texture, moon, color }) {
  const moons = useRef([]);
  const canHover = window.matchMedia("(hover: hover)").matches;
  const time = useRef(0);
  const [planetMap, moonMap] = useTexture([
    "/planet-textures/" + texture + ".jpg", "/moon-textures/" + moon + "-moon.jpg",
  ]);
  const rings = useMemo(() => [...new Set(items.map(item => item.orbit))], [items]);
  const phases = useMemo(() => items.map(item => {
    const peers = items.filter(other => other.orbit === item.orbit);
    return peers.indexOf(item) / peers.length * Math.PI * 2 + item.orbit * .49;
  }), [items]);

  useFrame((_, delta) => {
    if (!active || !canHover) time.current += Math.min(delta, .05);
    items.forEach(({ orbit, speed }, i) => {
      const angle = phases[i] + time.current * speed * .6;
      moons.current[i].position.set(Math.cos(angle) * orbit, 0, Math.sin(angle) * orbit);
    });
  });

  return <>
    <mesh>
      <sphereGeometry args={[1.6, 48, 32]} />
      <meshStandardMaterial map={planetMap} emissive={color} emissiveIntensity={.15} />
    </mesh>
    <Atmosphere radius={1.6} color={color} />
    {rings.map(radius => <OrbitRing key={radius} radius={radius} />)}
    {items.map((item, i) => {
      const selected = item === active;
      const Tag = item.url ? "a" : "button";
      return <group key={item.name} ref={node => {moons.current[i] = node;}}>
        <mesh scale={item.size + (selected ? .28 : .15)}
          onClick={event => {
            if (event.delta >= 6) return;
            event.stopPropagation();
            select(selected ? null : item);
            if (item.url) window.open(item.url, "_blank", "noopener,noreferrer");
          }}>
          <sphereGeometry args={[.9, 32, 24]} />
          <meshStandardMaterial map={moonMap} emissive={color} emissiveIntensity={selected ? .5 : .16} />
        </mesh>
        <Html center zIndexRange={[30, 1]}>
          <Tag className="orbit-item" aria-label={item.name} aria-current={selected}
            {...(item.url ? {href: item.url, target: "_blank", rel: "noopener noreferrer"} : {})}
            onPointerEnter={e => {if (e.pointerType === "mouse") select(item);}}
            onPointerLeave={e => {if (e.pointerType === "mouse") select(null);}}
            onFocus={() => select(item)} onBlur={() => select(null)} onClick={() => select(item)}>
            {item.icon.startsWith("/") ? <img src={item.icon} alt="" draggable={false} /> : item.icon}
          </Tag>
        </Html>
      </group>;
    })}
  </>;
}
