import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function Star({ offset }) {
  const ref = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() + offset;

    const cycle = t % 8;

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
    <group ref={ref} rotation={[0, 0, -0.34]}>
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

    </group>
  );
}

export default function ShootingStar() {
  return (
    <>
      <Star offset={0} />

      <Star offset={3.1} />
    </>
  );
}
