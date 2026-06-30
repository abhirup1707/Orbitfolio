import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { useState } from "react";
import { useLoader } from "@react-three/fiber";
import * as THREE from "three";
import Intro from "../components/UI/Intro";
import SolarSystem from "./SolarSystem";
import SpaceDust from "../components/SpaceDust";
import ShootingStar from "../components/ShootingStar";
import BackgroundPlanet from "../components/BackgroundPlanet";
import RingedPlanet from "../components/RingedPlanet";
export default function SpaceScene({
    
  selectedPlanet,
  setSelectedPlanet,
  
}) {
    const mobile = window.innerWidth < 768;
  return (
    <>
      <Intro />

      <Canvas
camera={{
  position: mobile ? [0, 8, 52] : [0, 12, 38],
  fov: mobile ? 60 : 45,
}}
      >
        <color attach="background" args={["#00030a"]} />

        <fog attach="fog" args={["#00030a", 40, 120]} />

        <ambientLight intensity={1.4} />

        {/* About planet acts like the Sun */}
        <pointLight
          position={[0, 0, 0]}
          intensity={40}
          distance={120}
          color="#66ccff"
        />

{/* White Stars */}
<Stars
  radius={350}
  depth={120}
  count={14000}
  factor={8}
  saturation={0}
  fade
  speed={0.5}
/>

{/* Blue Stars */}
<Stars
  radius={340}
  depth={120}
  count={3500}
  factor={4}
  color="#9BD8FF"
  fade
  speed={0.2}
/>

{/* Golden Stars */}
<Stars
  radius={345}
  depth={120}
  count={2200}
  factor={3}
  color="#FFE58A"
  fade
  speed={0.15}
/>

{/* Purple Stars */}
<Stars
  radius={355}
  depth={120}
  count={1800}
  factor={3}
  color="#C8A2FF"
  fade
  speed={0.1}
/>
 <SpaceDust />       
<BackgroundPlanet />
<RingedPlanet />
        <SolarSystem
          selectedPlanet={selectedPlanet}
          setSelectedPlanet={setSelectedPlanet}
        />
<ShootingStar />
<OrbitControls
enablePan={false}
enableZoom
enableRotate
minDistance={8}
maxDistance={80}
enableDamping
dampingFactor={0.08}
/>
      </Canvas>
    </>
  );
}