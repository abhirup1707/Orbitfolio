import { useTexture, Billboard } from "@react-three/drei";

export default function BackgroundPlanet() {

  const texture = useTexture("/background/giant-planet.png");

  const mobile = window.innerWidth < 768;

  return (
    <Billboard
      position={
        mobile
          ? [18, -8, -70]
          : [28, -10, -70]
      }
    >
      <mesh>
        <planeGeometry
          args={
            mobile
              ? [12,12]
              : [18,18]
          }
        />

        <meshBasicMaterial
          map={texture}
          transparent
          opacity={0.7}
          depthWrite={false}
        />
      </mesh>
    </Billboard>
  );
}