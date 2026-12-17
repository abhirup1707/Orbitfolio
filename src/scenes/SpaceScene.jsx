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
  const portrait = window.innerWidth < window.innerHeight;
  return (
    <main className="universe">
      <Intro />
      <Canvas dpr={[1, 1.4]} camera={{
        position: portrait ? [0, 28 * window.innerHeight / window.innerWidth, 30 * window.innerHeight / window.innerWidth] : [0, 16, Math.max(39, 55 * window.innerHeight / window.innerWidth)],
        fov: portrait ? 62 : 45,
      }}>
        <DeepSky portrait={portrait} />
        <fog attach="fog" args={["#070c20", 65, 165]} />
        <ambientLight intensity={0.85} />
        <directionalLight position={[-6, 8, 4]} intensity={2.1} color="#fff4e8" />
        <pointLight intensity={95} distance={40} color="#ffdbab" />
        <Stars radius={230} depth={95} count={8500} factor={8} saturation={0.32} fade speed={0.3} />
        <SpaceDust />
        <BackgroundPlanet />
        <RingedPlanet />
        <OrbitalStructures portrait={portrait} />
        <SolarSystem />
        <ShootingStar />
        <OrbitControls enablePan={false} minDistance={8} maxDistance={115}
          rotateSpeed={0.55} enableDamping dampingFactor={0.09} />
      </Canvas>
    </main>
  );
}
