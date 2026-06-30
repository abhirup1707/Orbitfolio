import { useEffect, useRef } from "react";
import { OrbitControls } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { gsap } from "gsap";

export default function CameraController({
  selectedPlanet,
  planetPositions,
}) {
  const controlsRef = useRef();

  const { camera } = useThree();

  useEffect(() => {
    if (
      !selectedPlanet ||
      !planetPositions[selectedPlanet] ||
      !controlsRef.current
    )
      return;

    const target = planetPositions[selectedPlanet];

    // Camera animation
    gsap.to(camera.position, {
      x: target.x + 6,
      y: target.y + 3,
      z: target.z + 6,
      duration: 2,
      ease: "power2.inOut",
      onUpdate: () => {
        controlsRef.current.update();
      },
    });

    // Look at planet
    gsap.to(controlsRef.current.target, {
      x: target.x,
      y: target.y,
      z: target.z,
      duration: 2,
      ease: "power2.inOut",
      onUpdate: () => {
        controlsRef.current.update();
      },
    });
  }, [selectedPlanet, planetPositions, camera]);

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={false}
      enableZoom={true}
      enableRotate={true}
      minDistance={5}
      maxDistance={60}
      dampingFactor={0.08}
      enableDamping
    />
  );
}