import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, useTexture } from "@react-three/drei";
import { skills } from "../../data/skills.jsx";
import OrbitRing from "./OrbitRing";

const phases = skills.map(skill => {
  const peers = skills.filter(other => other.orbit === skill.orbit);
  return peers.indexOf(skill) / peers.length * Math.PI * 2 + skill.orbit * 0.35;
});

export default function PlanetView({
  planetTexture,
  moonTexture,
  title,
  planetColor
}) {
  const moons = useRef([]);
  const planetRef = useRef();
  const [hoveredMoon, setHoveredMoon] = useState(null);
  const mainTexture = useTexture(planetTexture);
const moonMap = useTexture(moonTexture);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    moons.current.forEach((moon, index) => {
      if (!moon) return;

      const { orbit, speed } = skills[index];
      const angle = phases[index] + t * speed;
      moon.position.set(Math.cos(angle) * orbit, 0, Math.sin(angle) * orbit);
    });
  });

  return (
    <>
      {/* Main Planet */}
      <mesh ref={planetRef}>
        <sphereGeometry args={[1.6, 64, 64]} />

<meshStandardMaterial
    map={mainTexture}
    roughness={0.92}
    metalness={0}
    emissive={planetColor}
    emissiveIntensity={0.25}
/>
      </mesh>

      <Html position={[0, 5, 0]} center><div className="section-title">{title}</div></Html>
    {/* Orbit Rings */}

    <OrbitRing radius={4} />
    <OrbitRing radius={6} />
    <OrbitRing radius={8} />
    <OrbitRing radius={10} />
    <OrbitRing radius={12} />
    <OrbitRing radius={14} />
      {/* Orbiting Moons */}
      {skills.map((skill, index) => (
        <group
          key={index}
          ref={(el) => (moons.current[index] = el)}
        >
          {/* Moon */}
          <mesh
scale={
  hoveredMoon === index
    ? skills[index].size + 0.25
    : skills[index].size + 0.15
}
            onPointerOver={() => setHoveredMoon(index)}
            onPointerOut={() => setHoveredMoon(null)}
          >
            <sphereGeometry args={[0.9, 32, 24]} />

<meshStandardMaterial
    map={moonMap}
    roughness={0.95}
    metalness={0}

    emissive={planetColor}

    emissiveIntensity={
        hoveredMoon===index
        ?0.45
        :0.15
    }
/>
          </mesh>

          {/* Icon */}
          <Html
  center
  transform
  distanceFactor={8}
  occlude={[planetRef]}
>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                pointerEvents: "none",
                transform:
                  hoveredMoon === index
                    ? "scale(1.25)"
                    : "scale(1)",
                transition: "0.2s",
                filter:
                  "drop-shadow(0 0 8px #6EC6FF)",
              }}
            >
              <img
    src={skill.icon}
    alt={skill.name}
    draggable={false}
    style={{
        width:
            hoveredMoon===index
            ?
            "48px"
            :
            "38px",

        height:
            hoveredMoon===index
            ?
            "48px"
            :
            "38px",

        transition:"0.25s",

        filter:
        "drop-shadow(0 0 10px #6EC6FF)",

        pointerEvents:"none",

        userSelect:"none"
    }}
/>
            </div>
          </Html>

          {/* Hover Label */}
          {hoveredMoon === index && (
            <Html
              position={[0, 1.1, 0]}
              center
              transform
              distanceFactor={8}
            >
              <div
                style={{
                  padding: "6px 14px",
                  background: "rgba(20,20,30,.8)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(255,255,255,.15)",
                  borderRadius: "12px",
                  color: "white",
                  fontSize: "15px",
                  fontWeight: "600",
                  whiteSpace: "nowrap",
                  boxShadow:
                    "0 0 15px rgba(0,150,255,.3)",
                }}
              >
                {skill.name}
              </div>
            </Html>
          )}
        </group>
      ))}
    </>
  );
}
