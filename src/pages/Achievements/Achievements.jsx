import { Link } from "react-router-dom";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";

import AchievementView from "../../components/Planet/AchievementView";

export default function Skills() {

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

        <color attach="background" args={["#120d00"]} />

<fog attach="fog" args={["#120d00",18,45]} />

        <ambientLight
intensity={1.8}
color="#FFF59D"
/>

<pointLight
position={[0,0,0]}
intensity={22}
color="#FFD54F"
/>

        <Stars
          radius={250}
          depth={80}
          count={22000}
          factor={6}
          fade
        />

        <AchievementView
    title="ACHIEVEMENTS"

    planetColor="#d010bd"

    planetTexture="/planet-textures/achievements.jpg"

    moonTexture="/moon-textures/pink-moon.jpg"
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