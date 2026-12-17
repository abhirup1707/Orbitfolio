import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Vector3 } from "three";
import { useNavigate } from "react-router-dom";
import Planet from "../components/Planet/Planet";
import OrbitRing from "../components/Orbit/OrbitRing";
import { planets } from "../components/Planet/PlanetData";

export default function SolarSystem({ destination, select, ready }) {
  const flight = useRef(null);
  const navigate = useNavigate();
  useEffect(() => { ready(true); }, [ready]);

  useFrame(({ camera, scene }, delta) => {
    if (!destination) return;
    if (!flight.current) {
      const focus = scene.getObjectByName(destination).getWorldPosition(new Vector3());
      const start = camera.position.clone();
      const clearance = destination === "About" ? 7 : 3.1;
      const end = start.clone().sub(focus).setLength(clearance).add(focus);
      flight.current = { start, end, focus, target: new Vector3(), elapsed: 0 };
    }
    const f = flight.current;
    if (f.elapsed >= .83) return;
    f.elapsed += Math.min(delta, .06);
    const t = Math.min(1, f.elapsed / .83);
    const ease = t * t * (3 - 2 * t);
    camera.position.lerpVectors(f.start, f.end, ease);
    camera.lookAt(f.target.copy(f.focus).multiplyScalar(ease));
    if (t === 1) navigate("/" + destination.toLowerCase());
  });

  return planets.map(planet => (
    <group key={planet.id}>
      {planet.distance > 0 && <OrbitRing radius={planet.distance} />}
      <Planet {...planet} select={select} />
    </group>
  ));
}
