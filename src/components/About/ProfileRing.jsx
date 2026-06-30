import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function ProfileRing() {
  const ring = useRef();

  useFrame(() => {
    if (!ring.current) return;

    ring.current.rotation.z += 0.004;
  });

  return (
    <mesh ref={ring}>
      <torusGeometry args={[2.45, 0.035, 32, 180]} />

      <meshBasicMaterial
        color="#4FC3F7"
      />
    </mesh>
  );
}