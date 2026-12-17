import { AdditiveBlending } from "three";
import { useTexture } from "@react-three/drei";

export default function RingedPlanet() {

  const texture = useTexture("/background/ringed-planet.png");

  const mobile = window.innerWidth < 768;

  return (
    <mesh
      position={mobile ? [23, 0, -60] : [0, -2, -80]}
    >
      <planeGeometry
        args={mobile ? [21,21] : [21,21]}
      />

      <meshBasicMaterial
        map={texture}
        transparent
        blending={AdditiveBlending}
        depthWrite={false}
        alphaMap={texture}
        opacity={0.8}
      />
    </mesh>
  );
}
