import { Link } from "react-router-dom";
import { FiArrowUpRight, FiFileText, FiCompass, FiHeart, FiCode, FiGlobe } from "react-icons/fi";
import "./About.css";

export default function AboutView() {
  return (
    <main className="about-layout">
      <section className="identity">
        <div className="portrait">
          <img src="/profile.jpg" alt="Abhirup Chakrabarti" />
        </div>
        <h1>Abhirup Chakrabarti</h1>
        <p>Full Stack Developer · AI Enthusiast</p>
        <div className="about-actions">
          <Link to="/contact">Get in touch <FiArrowUpRight /></Link>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer"><FiFileText /> Resume</a>
        </div>
      </section>
      <article className="about-story glass">
        <h2>About me</h2>
        <p>I’m studying for a bachelor’s degree in Mathematics and building interactive web apps.
          I work on everything from the way a planet moves when you drag it
          to the code that keeps a multiplayer game in sync.</p>
        <dl>
          <div><dt><FiCode />What I build</dt>
          <dd>Full-stack apps, AI tools and multiplayer games.</dd></div>
          <div><dt><FiCompass />Where I’m headed</dt>
          <dd>I want to work as a software engineer specializing in AI and full-stack development.</dd></div>
          <div><dt><FiHeart />Interests</dt>
          <dd>Cricket, football, coding, AI, mathematics and space.</dd></div>
          <div><dt><FiGlobe />Orbitfolio</dt>
          <dd>I built this solar system from scratch to turn my portfolio into a place you can explore.</dd></div>
        </dl>
        <Link to="/projects">Explore my projects <FiArrowUpRight /></Link>
      </article>
    </main>
  );
}
