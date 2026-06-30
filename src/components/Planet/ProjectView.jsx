import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, useTexture } from "@react-three/drei";
import { projects } from "../../data/projects";
import OrbitRing from "./OrbitRing";
import {
  SiPython,
  SiJavascript,
  SiReact,
  SiThreedotjs,
  SiNodedotjs,
  SiMongodb,
  SiCplusplus,
  SiOpenjdk,
} from "react-icons/si";



export default function ProjectView({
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

      const angle =
        (index / projects.length) * Math.PI * 2 +
        t * projects[index].speed

      moon.position.x =
  Math.cos(angle) * projects[index].orbit;

moon.position.z =
  Math.sin(angle) * projects[index].orbit;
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

      {/* Title */}
      <Html position={[0, 5, 0]} center>
        <div
          style={{
            color: "blue",
            fontSize: "42px",
            fontWeight: "bold",
            letterSpacing: "2px",
          }}
        >
          PROJECTS
        </div>
      </Html>
    {/* Orbit Rings */}

    <OrbitRing radius={4} />
    <OrbitRing radius={6} />
    <OrbitRing radius={8} />
    <OrbitRing radius={10} />
    <OrbitRing radius={12} />
    <OrbitRing radius={14} />
      {/* Orbiting Moons */}
      {projects.map((project, index) => (
        <group
          key={index}
          ref={(el) => (moons.current[index] = el)}
        >
          {/* Moon */}
<mesh
  scale={
    hoveredMoon === index
      ? projects[index].size + 0.25
      : projects[index].size + 0.15
  }

  onPointerOver={() => {
    setHoveredMoon(index);

    if (project.url) {
      document.body.style.cursor = "pointer";
    }
  }}

  onPointerOut={() => {
    setHoveredMoon(null);
    document.body.style.cursor = "default";
  }}

  onClick={() => {
    if (project.url) {
      window.open(project.url, "_blank");
    }
  }}
>
            <sphereGeometry args={[0.9, 64, 64]} />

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
    src={project.icon}
    alt={project.name}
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
                {project.name}
              </div>
            </Html>
          )}
        </group>
      ))}
    </>
  );
}