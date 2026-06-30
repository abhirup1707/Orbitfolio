import { useTexture } from "@react-three/drei";

export default function RingedPlanet() {

  const texture = useTexture("/background/ringed-planet.png");

  const mobile = window.innerWidth < 768;

  return (
    <mesh
      position={mobile ? [-12, 10, -60] : [-50, 15, -80]}
    >
      <planeGeometry
        args={mobile ? [20,20] : [35,35]}
      />

      <meshBasicMaterial
        map={texture}
        transparent
        opacity={100}
      />
    </mesh>
  );
}