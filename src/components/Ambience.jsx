import { useEffect, useRef, useState } from "react";
import { FiVolume2, FiVolumeX } from "react-icons/fi";

// A quiet, slowly shifting open chord. Nothing starts before the first gesture.
function createAmbience() {
  const context = new AudioContext();
  const master = context.createGain();
  master.gain.value = 0;
  master.connect(context.destination);
  [110, 164.81, 220.25, 277.18, 329.63].forEach((frequency, i) => {
    const voice = context.createOscillator();
    voice.frequency.value = frequency;
    const gain = context.createGain();
    gain.gain.value = .18;
    const tide = context.createOscillator();
    tide.frequency.value = .029 + .011 * i;
    const depth = context.createGain();
    depth.gain.value = .12;
    tide.connect(depth).connect(gain.gain);
    voice.connect(gain).connect(master);
    tide.start();
    voice.start();
  });
  return { context, master };
}

export default function Ambience() {
  const engine = useRef(null);
  const [enabled, setEnabled] = useState(false);
  useEffect(() => () => { engine.current?.context.close(); }, []);
  useEffect(() => {
    if (!engine.current) return;
    const { context, master } = engine.current;
    let timer;
    function update() {
      clearTimeout(timer);
      const play = enabled && !document.hidden;
      master.gain.setTargetAtTime(play ? .085 : 0, context.currentTime, .16);
      if (play) context.resume();
      else timer = setTimeout(() => context.suspend(), 800);
    }
    update();
    document.addEventListener("visibilitychange", update);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, [enabled]);
  if (!window.AudioContext) return null;
  return <button className="sound" aria-label="Ambient sound" aria-pressed={enabled}
    title={enabled ? "Mute ambient sound" : "Play ambient sound"}
    onClick={() => {
      engine.current ??= createAmbience();
      if (!enabled) engine.current.context.resume();
      setEnabled(!enabled);
    }}>
    {enabled ? <FiVolume2 /> : <FiVolumeX />}
  </button>;
}
