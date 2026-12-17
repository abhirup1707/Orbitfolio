import { useMemo } from "react";
import { Points, PointMaterial } from "@react-three/drei";

export default function SpaceDust() {

  const particles = useMemo(() => {

    const arr = [];
    let seed = 176;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };

    for (let i = 0; i < 1800; i++) {

      arr.push(
        (random() - 0.5) * 250,
        (random() - 0.5) * 250,
        (random() - 0.5) * 250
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
