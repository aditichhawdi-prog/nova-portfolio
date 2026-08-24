import { useState } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="app">

      {/* Navbar */}
      {/* Navbar */}
<nav className="navbar">

  <div className="logo">
    NOVA<span>.</span>
  </div>

  <div className={`nav-links ${menuOpen ? "open" : ""}`}>

    <a href="#home" onClick={() => setMenuOpen(false)}>
      Home
    </a>

    <a href="#about" onClick={() => setMenuOpen(false)}>
      About
    </a>

    <a href="#skills" onClick={() => setMenuOpen(false)}>
      Skills
    </a>

    <a href="#projects" onClick={() => setMenuOpen(false)}>
      Projects
    </a>

    <a href="#contact" onClick={() => setMenuOpen(false)}>
      Contact
    </a>

  </div>

  <button
    className="menu-btn"
    onClick={() => setMenuOpen(!menuOpen)}
    aria-label="Toggle navigation menu"
  >
    ☰
  </button>

</nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-text">
          <p className="welcome">WELCOME TO MY PORTFOLIO</p>

          <h1>
            Hi, I'm <span>Aditi Chhawadi</span>
          </h1>

          <h2>Creative Developer & Student</h2>

          <p className="description">
            I create modern, clean and interactive digital experiences
            using technology and creativity.
          </p>

          <div className="buttons">
            <a href="#projects" className="btn primary">
              View My Work
            </a>

            <a href="#contact" className="btn secondary">
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero-card">
          <div className="profile-circle">
            V
          </div>

          <h3>Creative Mind</h3>
          <p>Building ideas into reality.</p>
        </div>
      </section>

      {/* About */}
      <section className="section" id="about">
        <p className="section-tag">ABOUT ME</p>
        <h2>Turning Ideas Into <span>Digital Experiences</span></h2>

        <p className="section-text">
          I'm a technology enthusiast who enjoys learning new technologies,
          creating projects and solving interesting problems. I believe
          great websites should be beautiful, simple and useful.
        </p>
      </section>

      {/* Skills */}
      <section className="section skills-section" id="skills">
        <p className="section-tag">MY SKILLS</p>
        <h2>Technologies I <span>Work With</span></h2>

        <div className="skills">
          <div className="skill">HTML</div>
          <div className="skill">CSS</div>
          <div className="skill">JavaScript</div>
          <div className="skill">React.js</div>
          <div className="skill">Python</div>
          <div className="skill">Git & GitHub</div>
        </div>
      </section>

      {/* Projects */}
      <section className="section" id="projects">
        <p className="section-tag">MY WORK</p>
        <h2>Featured <span>Projects</span></h2>

        <div className="projects">

          <div className="project-card">
            <span>01</span>
            <h3>Web Development</h3>
            <p>
              A modern responsive website built with clean UI and
              interactive components.
            </p>
          </div>

          <div className="project-card">
            <span>02</span>
            <h3>Python Project</h3>
            <p>
              A practical Python-based project focused on solving
              real-world problems.
            </p>
          </div>

          <div className="project-card">
            <span>03</span>
            <h3>React Application</h3>
            <p>
              A modern single-page application developed using React.js.
            </p>
          </div>

        </div>
      </section>

      {/* Contact */}
      <section className="section contact" id="contact">
        <p className="section-tag">GET IN TOUCH</p>
        <h2>Let's Create Something <span>Great</span></h2>

        <p className="section-text">
          Have an idea or want to work together? Feel free to reach out.
        </p>

        <a href="mailto:yourmail@example.com" className="btn primary">
          Say Hello →
        </a>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 Nova Portfolio. Built with React.js ❤️</p>
      </footer>

    </div>
  );
}

export default App;
