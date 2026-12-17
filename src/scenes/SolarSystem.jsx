import Planet from "../components/Planet/Planet";
import OrbitRing from "../components/Orbit/OrbitRing";
import { planets } from "../components/Planet/PlanetData";

export default function SolarSystem() {
  return (
    <>
      {planets.map((planet) => (
        <group key={planet.id}>

          {/* Orbit Ring */}
          {planet.distance !== 0 && (
            <OrbitRing radius={planet.distance} />
          )}

          {/* Planet */}
          <Planet {...planet} />

        </group>
      ))}
    </>
  );
}
