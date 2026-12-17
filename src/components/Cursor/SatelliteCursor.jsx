import { useEffect, useRef } from "react";

import "./SatelliteCursor.css";

export default function SatelliteCursor() {
  const cursorRef = useRef();

  useEffect(() => {
    const move = (e) => {
      cursorRef.current.style.transform =
        "translate3d(" + e.clientX + "px," + e.clientY + "px,0) translate(-50%, -50%)";
    };

    window.addEventListener("mousemove", move);

    return () => {
      window.removeEventListener("mousemove", move);
    };
  }, []);

  return (
    <div ref={cursorRef} className="satelliteCursor">
      <img src="/icons/satellite.svg" alt="Satellite Cursor" />
    </div>
  );
}
