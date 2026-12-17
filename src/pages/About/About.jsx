import { Link } from "react-router-dom";
import { Canvas } from "@react-three/fiber";
import PlanetSky from "../../components/Planet/PlanetSky";
import { OrbitControls } from "@react-three/drei";

import AboutView from "../../components/About/AboutView";

export default function About() {
  return (
    <>
      <Link to="/" className="back-link">← Back to Orbitfolio</Link>

      <Canvas dpr={[1, 1.4]}
        camera={{
          position: [0, 8, 18],
          fov: 50,
        }}
      >
<color attach="background" args={["#020611"]} />

<fog attach="fog" args={["#020611", 18, 45]} />

<ambientLight intensity={1.8} color="#A5D8FF" />

<pointLight
  position={[0,0,0]}
  intensity={22}
  color="#4FC3F7"
/>

        <PlanetSky tint="#ceeaff" subdued />

        <AboutView />

        <OrbitControls
          enablePan={false}
          enableZoom={true}
          enableRotate={true}
          minDistance={6}
          maxDistance={35}
        />
      </Canvas>
    </>
  );
}
