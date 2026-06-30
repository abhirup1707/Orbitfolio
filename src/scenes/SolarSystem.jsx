import { useState } from "react";

import Planet from "../components/Planet/Planet";
import OrbitRing from "../components/Orbit/OrbitRing";
import { planets } from "../components/Planet/PlanetData";

export default function SolarSystem({
  selectedPlanet,
  setSelectedPlanet,
}) {

  const [planetPositions, setPlanetPositions] = useState({});

  const setPlanetPosition = (name, position) => {
    setPlanetPositions((prev) => ({
      ...prev,
      [name]: position,
    }));
  };

  return (
    <>
      {planets.map((planet) => (
        <group key={planet.id}>

          {/* Orbit Ring */}
          {planet.distance !== 0 && (
            <OrbitRing radius={planet.distance} />
          )}

          {/* Planet */}
          <Planet
            {...planet}
            selectedPlanet={selectedPlanet}
            setSelectedPlanet={setSelectedPlanet}
            setPlanetPosition={setPlanetPosition}
          />

        </group>
      ))}
    </>
  );
}