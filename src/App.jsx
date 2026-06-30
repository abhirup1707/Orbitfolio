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

export default function App() {
  const mobile = window.innerWidth < 768;
  return (
    <BrowserRouter>

      {!mobile && <SatelliteCursor />}

      <Astronaut />

      <Routes>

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