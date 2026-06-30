import { Link } from "react-router-dom";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";

import AboutView from "../../components/About/AboutView";

export default function About() {
  return (
    <>
      <Link
        to="/"
        style={{
          position: "absolute",
          top: 40,
          left: 40,
          color: "white",
          zIndex: 100,
          textDecoration: "none",
          fontSize: "22px",
        }}
      >
        ← Back to Orbitfolio
      </Link>

      <Canvas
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

        <Stars
          radius={250}
          depth={80}
          count={15000}
          factor={5}
          fade
        />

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