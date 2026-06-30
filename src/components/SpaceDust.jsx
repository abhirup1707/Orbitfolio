import { useMemo } from "react";
import { Points, PointMaterial } from "@react-three/drei";

export default function SpaceDust() {

  const particles = useMemo(() => {

    const arr = [];

    for (let i = 0; i < 1800; i++) {

      arr.push(
        (Math.random() - 0.5) * 250,
        (Math.random() - 0.5) * 250,
        (Math.random() - 0.5) * 250
      );

    }

    return new Float32Array(arr);

  }, []);

  return (

    <Points positions={particles} stride={3}>

      <PointMaterial
        transparent
        color="#BFEFFF"
        size={0.12}
        sizeAttenuation
        depthWrite={false}
        opacity={0.35}
      />

    </Points>

  );

}