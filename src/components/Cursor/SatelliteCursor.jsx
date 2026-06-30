import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import "./SatelliteCursor.css";

export default function SatelliteCursor() {
  const cursorRef = useRef();

  useEffect(() => {
    const move = (e) => {
      gsap.to(cursorRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.18,
        ease: "power3.out",
      });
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