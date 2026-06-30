import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, useTexture } from "@react-three/drei";
import { achievements } from "../../data/achievements";
import OrbitRing from "./OrbitRing";

export default function achievementsView({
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
        (index / achievements.length) * Math.PI * 2 +
        t * achievements[index].speed;

      moon.position.x =
        Math.cos(angle) * achievements[index].orbit;

      moon.position.z =
        Math.sin(angle) * achievements[index].orbit;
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
            color: "#db07c6",
            fontSize: "42px",
            fontWeight: "bold",
            letterSpacing: "2px",
          }}
        >
          ACHIEVEMENTS
        </div>
      </Html>

      {/* Orbit Rings */}
      <OrbitRing radius={4} />
      <OrbitRing radius={6} />
      <OrbitRing radius={8} />

      {/* Orbiting Moons */}
      {achievements.map((item, index) => (
        <group
          key={index}
          ref={(el) => (moons.current[index] = el)}
        >
          <mesh
            scale={
              hoveredMoon === index
                ? item.size + 0.25
                : item.size + 0.15
            }
            onPointerOver={() => setHoveredMoon(index)}
            onPointerOut={() => setHoveredMoon(null)}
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

          {/* Text Icon */}
          <Html
  center
  transform
  distanceFactor={8}
  occlude={[planetRef]}
>
            <div
              style={{
                width: hoveredMoon === index ? "54px" : "46px",
                height: hoveredMoon === index ? "54px" : "46px",

                display: "flex",
                justifyContent: "center",
                alignItems: "center",

                color: "white",
                fontWeight: "700",

                fontSize:
                  hoveredMoon === index ? "22px" : "18px",

                transition: "0.2s",

                textShadow: "0 0 10px #6EC6FF",

                userSelect: "none",
              }}
            >
              {item.icon}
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
                {item.name}
              </div>
            </Html>
          )}
        </group>
      ))}
    </>
  );
}