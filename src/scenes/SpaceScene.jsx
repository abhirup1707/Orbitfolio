import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DeepSky from "../components/DeepSky";
import OrbitalStructures from "../components/OrbitalStructures";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import Intro from "../components/UI/Intro";
import SolarSystem from "./SolarSystem";
import SpaceDust from "../components/SpaceDust";
import ShootingStar from "../components/ShootingStar";
import BackgroundPlanet from "../components/BackgroundPlanet";
import RingedPlanet from "../components/RingedPlanet";

export default function SpaceScene() {
  const [destination, setDestination] = useState(null);
  const [ready, setReady] = useState(false);
  const navigate = useNavigate();
  function select(name) {
    if (destination) return;
    if (!ready || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      navigate("/" + name.toLowerCase());
    } else setDestination(name);
  }
  const portrait = window.innerWidth < window.innerHeight;
  return (
    <main className={destination ? "universe traveling" : "universe"}>
      {!ready && <div className="launch" role="status"><i />Orbitfolio</div>}
      <Intro select={select} />
      <Canvas shadows={!portrait} dpr={[1, 1.4]} camera={{
        position: portrait ? [0, 28 * window.innerHeight / window.innerWidth, 30 * window.innerHeight / window.innerWidth] : [0, 16, Math.max(39, 55 * window.innerHeight / window.innerWidth)],
        fov: portrait ? 62 : 45,
      }}>
        <DeepSky portrait={portrait} />
        <fog attach="fog" args={["#070c20", 65, 165]} />
        <ambientLight intensity={0.65} />
        <directionalLight position={[-30, 40, 20]} intensity={2.1} color="#fff4e8"
          castShadow={!portrait} shadow-bias={-.0006} shadow-normalBias={.05}
          shadow-camera-left={-26} shadow-camera-right={26}
          shadow-camera-top={26} shadow-camera-bottom={-26} shadow-camera-far={90} />
        <pointLight intensity={145} distance={40} color="#ffdbab" />
        <Stars radius={230} depth={95} count={8500} factor={8} saturation={0.32} fade speed={0.3} />
        <SpaceDust />
        <BackgroundPlanet />
        <RingedPlanet />
        <OrbitalStructures portrait={portrait} />
        <SolarSystem destination={destination} select={select} ready={setReady} />
        <ShootingStar />
        <OrbitControls enabled={!destination} enablePan={false} minDistance={8} maxDistance={115}
          rotateSpeed={0.55} enableDamping dampingFactor={0.09} />
      </Canvas>
    </main>
  );
}
