import { Link } from "react-router-dom";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";

import ContactView from "../../components/Planet/ContactView";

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

        <color attach="background" args={["#110203"]} />

<fog attach="fog" args={["#110203",18,45]} />

        <ambientLight
intensity={1.8}
color="#FFCDD2"
/>

<pointLight
position={[0,0,0]}
intensity={22}
color="#EF5350"
/>

        <Stars
          radius={250}
          depth={80}
          count={12000}
          factor={6}
          fade
        />

        <ContactView
    title="CONTACTS"

    planetColor="#430370"

    planetTexture="/planet-textures/contact.jpg"

    moonTexture="/moon-textures/purple-moon.jpg"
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