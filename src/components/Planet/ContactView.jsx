import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, useTexture } from "@react-three/drei";
import { contacts } from "../../data/contacts";
import OrbitRing from "./OrbitRing";

export default function contactsView({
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
        (index / contacts.length) * Math.PI * 2 +
        t * contacts[index].speed;

      moon.position.x =
        Math.cos(angle) * contacts[index].orbit;

      moon.position.z =
        Math.sin(angle) * contacts[index].orbit;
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
            color: "#7a07af",
            fontSize: "42px",
            fontWeight: "bold",
            letterSpacing: "2px",
          }}
        >
          CONTACTS
        </div>
      </Html>

      {/* Orbit Rings */}
      <OrbitRing radius={4} />
      <OrbitRing radius={6} />
      <OrbitRing radius={8} />

      {/* Orbiting Moons */}
      {contacts.map((item, index) => (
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

  onPointerOver={() => {
    setHoveredMoon(index);
    document.body.style.cursor = "pointer";
  }}

  onPointerOut={() => {
    setHoveredMoon(null);
    document.body.style.cursor = "default";
  }}

  onClick={() => {
    window.open(item.url, "_blank");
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

          {/* Text Icon */}
          <Html
  center
  transform
  distanceFactor={8}
  occlude={[planetRef]}
>
<img
  src={item.icon}
  alt={item.name}
  draggable={false}
  style={{
    width: hoveredMoon === index ? "50px" : "40px",
    height: hoveredMoon === index ? "50px" : "40px",
    transition: "0.25s",
    filter: "drop-shadow(0 0 10px #6EC6FF)",
    pointerEvents: "none",
    userSelect: "none",
  }}
/>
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