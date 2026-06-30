import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useNavigate } from "react-router-dom";
import "../UI/PlanetLabel.css";
import { Html, useTexture } from "@react-three/drei";

export default function Planet({
  name,
  icon,
  texture,
  color,
  distance,
  speed,
  angle,
  selectedPlanet,
  setSelectedPlanet,
  setPlanetPosition,
}) {
  const planetRef = useRef();
  const [hovered, setHovered] = useState(false);
const navigate = useNavigate();
const planetTexture = useTexture(texture);
  useFrame(({ clock }) => {
    if (!planetRef.current) return;

    // Orbit
    if (distance !== 0) {
      const t = clock.getElapsedTime();

      const orbitAngle =
        THREE.MathUtils.degToRad(angle) +
        t * speed;

      const x = Math.cos(orbitAngle) * distance;
      const z = Math.sin(orbitAngle) * distance;

      planetRef.current.position.set(x, 0, z);
    }

    // Rotation
    planetRef.current.rotation.y +=
  distance === 0 ? 0.0015 : 0.0025;
//   if (distance === 0) {
//   const glow = 1 + Math.sin(clock.getElapsedTime() * 2) * 0.03;

//   planetRef.current.children.forEach((child) => {
//     if (child.material?.transparent) {
//       child.scale.set(glow, glow, glow);
//     }
//   });
// }
    if (distance === 0) {
  const pulse = 1 + Math.sin(clock.getElapsedTime() * 2) * 0.04;

  planetRef.current.scale.set(pulse, pulse, pulse);
}

    // Hover scale
    const targetScale =
  hovered
    ? 1.28
    : distance === 0
    ? 1
    : 1;

    planetRef.current.scale.lerp(
      new THREE.Vector3(
        targetScale,
        targetScale,
        targetScale
      ),
      0.08
    );

    // Send live position to CameraController
    if (setPlanetPosition) {
      setPlanetPosition(
        name,
        planetRef.current.position.clone()
      );
    }
  });
const mobile = window.innerWidth < 768;
  return (
      <group
    ref={planetRef}
    onPointerOver={() => {
      setHovered(true);
      document.body.style.cursor = "pointer";
    }}
    onPointerOut={() => {
      setHovered(false);
      document.body.style.cursor = "default";
    }}
    onClick={() => {
      navigate("/" + name.toLowerCase());
    }}
  >
    <mesh
      ref={planetRef}
      onPointerOver={() => {
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "default";
      }}
onClick={() => {
  navigate("/" + name.toLowerCase());
}}
    >
<sphereGeometry
  args={[
    distance === 0
      ? 3.6
      : mobile
      ? 1.7
      : 1.4,

    mobile ? 20 : 32,
    mobile ? 20 : 32,
  ]}
/>
{/* {distance === 0 && (
  <mesh scale={1.18}>
    <sphereGeometry args={[2.05, 64, 64]} />

    <meshBasicMaterial
      color="#ffb347"
      transparent
      opacity={0}
      depthWrite={false}
    />
  </mesh>
)} */}
<meshStandardMaterial
  map={planetTexture}
  roughness={0.95}
  metalness={0}
  emissive={distance === 0 ? "#ffb347" : color}
emissiveIntensity={
  distance === 0
    ? 0
    : hovered
    ? 0.45
    : 0.18
}
/>

{/* <Html
  center
  distanceFactor={10}
  transform
>
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      pointerEvents: "none",
      filter: `drop-shadow(0 0 15px ${color})`,
    }}
  >
<img
  src={icon}
  alt={name}
  draggable={false}
  style={{
width: distance === 0 ? "70px" : mobile ? "52px" : "46px",
height: distance === 0 ? "70px" : mobile ? "52px" : "46px",
    pointerEvents: "none",
    userSelect: "none",
    filter: `drop-shadow(0 0 12px ${color})`,
  }}
/>
  </div>
</Html> */}

      {(hovered || (mobile && !document.body.classList.contains("chat-open"))) && (
        <Html
          center
position={[
  0,
  distance === 0
    ? (mobile ? 3.8 : 4.2)
    : (mobile ? 2.8 : 1.6),
  0,
]}
        >
<div className="planetLabel">

    <img
        src={icon}
        alt={name}
        draggable={false}
        className="planetLabelIcon"
    />

    <span>{name}</span>

</div>
        </Html>
      )}
    </mesh>
    </group>
  );
}