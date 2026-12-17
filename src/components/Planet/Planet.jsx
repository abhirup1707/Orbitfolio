import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { AdditiveBlending, CanvasTexture, MathUtils } from "three";
import Atmosphere from "./Atmosphere";
import "../UI/PlanetLabel.css";
import { Html, useTexture } from "@react-three/drei";

function makeGlow() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  for (const [radius, alpha] of [[0, 1], [.27, .95], [.31, .48], [.4, .19], [.6, .06], [1, 0]]) {
    gradient.addColorStop(radius, "rgba(255,255,255," + alpha + ")");
  }
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 256, 256);
  return new CanvasTexture(canvas);
}

const glow = makeGlow();

export default function Planet({ name, texture, color, distance, speed, angle, select }) {
  const orbit = useRef();
  const globe = useRef();
  const [hovered, setHovered] = useState(false);
  const map = useTexture(texture);
  const sun = distance === 0;
  const portrait = window.innerWidth < window.innerHeight;
  const radius = sun ? 3.45 : portrait ? 1.95 : 1.48;
  const phase = MathUtils.degToRad(angle);
  const url = "/" + name.toLowerCase();

  useFrame(({ clock }, delta) => {
    const a = phase + clock.elapsedTime * speed;
    orbit.current.position.set(Math.cos(a) * distance, 0, Math.sin(a) * distance);
    globe.current.rotation.y += Math.min(delta, 0.05) * (sun ? 0.09 : 0.15);
    const scale = MathUtils.damp(globe.current.scale.x, hovered ? 1.12 : 1, 10, delta);
    globe.current.scale.setScalar(scale);
  });

  return (
    <group ref={orbit} name={name}>
      <group ref={globe}>
      <mesh castShadow={!sun} receiveShadow={!sun}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={event => {
          event.stopPropagation();
          if (event.delta < 6) select(name);
        }}>
        <sphereGeometry args={[radius, 40, 32]} />
        {sun ? <meshBasicMaterial map={map} toneMapped={false} color={[1.7, 1.3, 1]} /> :
          <meshStandardMaterial map={map} roughness={0.86} emissive={color} emissiveIntensity={0.055} />}
      </mesh>
      <Atmosphere radius={radius} color={color} active={hovered} />
      </group>
      <sprite scale={[radius * 7, radius * 7, 1]}>
        <spriteMaterial map={glow} color={sun ? "#ff812d" : color} blending={AdditiveBlending}
          opacity={sun || hovered ? 0.95 : 0.46} transparent depthWrite={false} />
      </sprite>
      <Html center zIndexRange={[30, 1]} position={[0, radius * (portrait ? 1.9 : 1.35), 0]}>
        <a onPointerEnter={() => setHovered(true)} onPointerLeave={() => setHovered(false)} href={url} className="planetLabel" style={{ "--accent": color }} tabIndex={-1}
          onClick={event => { event.preventDefault(); select(name); }}>
          {name}
        </a>
      </Html>
    </group>
  );
}
