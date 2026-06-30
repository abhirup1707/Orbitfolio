import { Link } from "react-router-dom";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";

import ProjectView from "../../components/Planet/ProjectView";

export default function Projects() {

  return (

    <>

      <Link
        to="/"
        style={{
          position:"absolute",
          top:40,
          left:40,
          color:"white",
          zIndex:100,
          textDecoration:"none",
          fontSize:"22px"
        }}
      >
        ← Back to Orbitfolio
      </Link>

      <Canvas camera={{position:[0,8,16],fov:50}}>

        <color attach="background" args={["#090311"]} />

<fog attach="fog" args={["#090311",18,45]} />

        <ambientLight
intensity={1.8}
color="#CFA8FF"
/>

<pointLight
position={[0,0,0]}
intensity={22}
color="#B388FF"
/>

        <Stars
          radius={250}
          depth={80}
          count={22000}
          factor={6}
          fade
        />

        <ProjectView
    title="PROJECTS"

    planetColor="#0833cf"

    planetTexture="/planet-textures/projects.jpg"

    moonTexture="/moon-textures/blue-moon.jpg"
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