import { useSyncExternalStore } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Skills from "./pages/Skills/Skills";
import Projects from "./pages/Projects/Projects";
import Experience from "./pages/Experience/Experience";
import Achievements from "./pages/Achievements/Achievements";
import Contact from "./pages/Contact/Contact";

import Astronaut from "./components/Astronaut";
import SatelliteCursor from "./components/Cursor/SatelliteCursor";

function subscribe(listener) {
  window.addEventListener("resize", listener);
  return () => window.removeEventListener("resize", listener);
}

function viewport() {
  return (window.innerWidth < 768 ? "small" : "large") +
    (window.innerWidth < window.innerHeight ? "-portrait" : "-landscape");
}

export default function App() {
  const layout = useSyncExternalStore(subscribe, viewport);
  const mobile = layout.startsWith("small");
  return (
    <BrowserRouter>

      {!mobile && <SatelliteCursor />}

      <Astronaut />

      <Routes key={layout}>

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/skills" element={<Skills />} />

        <Route path="/projects" element={<Projects />} />

        <Route path="/experience" element={<Experience />} />

        <Route path="/achievements" element={<Achievements />} />

        <Route path="/contact" element={<Contact />} />

      </Routes>

    </BrowserRouter>
  );
}
