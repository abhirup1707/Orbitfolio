import { Link } from "react-router-dom";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";

import PlanetView from "../../components/Planet/PlanetView";

export default function Skills() {

  return (

    <>

      <Link to="/" className="back-link">← Back to Orbitfolio</Link>

      <Canvas dpr={[1, 1.4]} camera={{position:[0,8,16],fov:50}}>

        <color attach="background" args={["#020b06"]} />

<fog attach="fog" args={["#020b06",20,50]} />

        <ambientLight
    intensity={1.8}
    color="#B8F5A2"
/>

<pointLight
position={[0,0,0]}
intensity={22}
color="#69F0AE"
/>

        <Stars
          radius={250}
          depth={80}
          count={8500}
          factor={6}
          fade
        />

        <PlanetView
    title="SKILLS"

    planetColor="#81C784"

    planetTexture="/planet-textures/skills.jpg"

    moonTexture="/moon-textures/green-moon.jpg"
/>

<OrbitControls
  enablePan={false}
  enableZoom={true}
  minDistance={6}
  maxDistance={35}
  enableRotate={true}
/>

      </Canvas>

    </>

  );

}
