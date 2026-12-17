import { useState } from "react";
import { useThree } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import DeepSky from "../DeepSky";

export default function PlanetSky({ tint, subdued = false }) {
  const camera = useThree(state => state.camera);
  const portrait = useThree(state => state.size.height > state.size.width);
  // Align the sky once. Subsequent camera motion must leave it fixed in space.
  const [pitch] = useState(() => Math.atan2(camera.position.y, camera.position.z));

  return (
    <>
      <DeepSky portrait={portrait} pitch={pitch} tint={tint} intensity={subdued ? 0.44 : 0.78} />
      <Stars radius={250} depth={80} count={8500} factor={subdued ? 5 : 6} fade />
    </>
  );
}
