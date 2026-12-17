import { Link } from "react-router-dom";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";

import ExperienceView from "../../components/Planet/ExperienceView";

export default function Experience() {
  return (
    <>
      <Link to="/" className="back-link">← Back to Orbitfolio</Link>

      <Canvas dpr={[1, 1.4]}
        camera={{
          position: [0, 8, 16],
          fov: 50,
        }}
      >
        <color attach="background" args={["#120700"]} />

<fog attach="fog" args={["#120700",18,45]} />

        <ambientLight
intensity={1.8}
color="#FFD180"
/>

<pointLight
position={[0,0,0]}
intensity={22}
color="#FFB74D"
/>

        <Stars
          radius={250}
          depth={80}
          count={8500}
          factor={6}
          fade
        />

        <ExperienceView
    title="EXPERIENCE"

    planetColor="#ecc70a"

    planetTexture="/planet-textures/experience.jpg"

    moonTexture="/moon-textures/brown-moon.jpg"
/>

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
