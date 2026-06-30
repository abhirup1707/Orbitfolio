import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function Moon({
  radius,
  speed,
  angle,
  children,
}) {
  const moonRef = useRef();

  useFrame(({ clock }) => {
    if (!moonRef.current) return;

    const t = clock.getElapsedTime() * speed + angle;

    moonRef.current.position.x = Math.cos(t) * radius;
    moonRef.current.position.z = Math.sin(t) * radius;
  });

  return (
    <group ref={moonRef}>
      {children}
    </group>
  );
}