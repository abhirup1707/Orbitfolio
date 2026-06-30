import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function Star({ offset }) {
  const ref = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() + offset;

    // Every 3.5 seconds
    const cycle = t % 3.5;

    if (cycle < 1) {
      const p = cycle / 1;

      ref.current.visible = true;

      ref.current.position.set(
        THREE.MathUtils.lerp(-40, 40, p),
        THREE.MathUtils.lerp(
          18 + Math.sin(offset) * 10,
          -12 + Math.cos(offset) * 8,
          p
        ),
        -45
      );
    } else {
      ref.current.visible = false;
    }
  });

  return (
    <group ref={ref}>
      <mesh>
        <sphereGeometry args={[0.12, 12, 12]} />
        <meshBasicMaterial color="white" toneMapped={false} />
      </mesh>

      <mesh position={[-0.9, 0, 0]}>
        <planeGeometry args={[2.2, 0.08]} />
        <meshBasicMaterial
          color="#9FD8FF"
          transparent
          opacity={0.6}
          toneMapped={false}
        />
      </mesh>

      <pointLight
        color="#AEE8FF"
        intensity={2}
        distance={8}
      />
    </group>
  );
}

export default function ShootingStar() {
  return (
    <>
      <Star offset={0} />
      <Star offset={1.2} />
      <Star offset={2.4} />
      <Star offset={3.1} />
    </>
  );
}