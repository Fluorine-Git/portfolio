export default function App()
{
  return (
    <div className="portfolio-app">
      <header className="site-header">
        <nav className="navbar">

          <a href="#hero" className="logo">DevPortfolio</a>
          <ul className="nav-links">
            <li><a href="#about">About</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>

        </nav>
      </header>

      <main>
        <section id="hero" className="hero-section">

          <div className="hero-grid">

            <div className="hero-card hero-image-card">
              <img
                src="https://via.placeholder.com/400x400"
                alt="Cedric Florin"
                className="hero-avatar"
              />
            </div>

            <div className="hero-card hero-intro-card">
              <p className="hero-greeting">Hello World!</p>
              <h1>I'm <span className="highlight">Cedric Florin</span></h1>
              <p className="hero-description">
                Insert Description
              </p>
              <div className="hero-buttons">
                <a href="#projects" className="btn primary-btn">View Work</a>
                <a href="#contact" className="btn secondary-btn">Contact</a>
              </div>
            </div>

            <div className="hero-card hero-education-card">
              <h2 className="education-title">Education</h2>
              <div className="education-details">
                <div>
                  <img
                    src="https://via.placeholder.com/50x50"
                    alt="logo"
                    className="admu-logo"
                  />
                  <h3>BS Computer Science</h3>
                  <p>Ateneo de Manila Univesity | 2024 - 2028</p>
                </div>
              </div>
            </div>

          </div>
        </section>

        <section id="about" className="about-section">
          <div className="about-grid">
            
            <div className="about-header-card">
              <h2>About Me</h2>
            </div>

            <div className="about-card about-bio-card">
              <p className="about-lead">
                insert
              </p>
              <p>
                insert
              </p>
            </div>

            <div className="about-card about-facts-card">
              <div className="fact-item">
                <span className="fact-label">Focus</span>
                <span className="fact-value">Insert</span>
              </div>
              <div className="fact-item">
                <span className="fact-label">Interests</span>
                <span className="fact-value">Insert</span>
              </div>
            </div>

          </div>
        </section>

        <section id="projects" className="projects-section">
          <div className="projects-grid">

            <div className="projects-header-card">
              <h2>Featured Projects</h2>
            </div>

            <div className="project-card">
              <div className="project-info">
                <span className="project-tag">HTML | CSS | React</span>
                <h3>Portfolio Website</h3>
                <p>Insert Short Descirption</p>
                <div className="project-links">
                  <a href="#" className="project-btn">Live Demo</a>
                  <a href="#" className="project-btn">GitHub</a>
                </div>
              </div>
            </div>

            <div className="project-card">
              <div className="project-info">
                <span className="project-tag">HTML | CSS | Python | Django</span>
                <h3>Commongrounds</h3>
                <p>Insert Short Descirption</p>
                <div className="project-links">
                  <a href="#" className="project-btn">Live Demo</a>
                  <a href="#" className="project-btn">GitHub</a>
                </div>
              </div>
            </div>

            <div className="project-card">
              <div className="project-info">
                <span className="project-tag">C++ | Arduino</span>
                <h3>Hands-On Pong</h3>
                <p>Insert Short Descirption</p>
                <div className="project-links">
                  <a href="#" className="project-btn">Live Demo</a>
                  <a href="#" className="project-btn">GitHub</a>
                </div>
              </div>
            </div>

            <div className="project-card">
              <div className="project-info">
                <span className="project-tag">Python</span>
                <h3>Terminal Wordle</h3>
                <p>Insert Short Descirption</p>
                <div className="project-links">
                  <a href="#" className="project-btn">Live Demo</a>
                  <a href="#" className="project-btn">GitHub</a>
                </div>
              </div>
            </div>

          </div>

        </section>

        <section id="skills" className="section">
          <h2>Skills</h2>
          <div className="skills-grid">

            <div className="skill-category">
              <h3>Languages</h3>
              <ul>
                <li>JavaScript | TypeScript</li>
                <li>HTML | CSS</li>
                <li>Python</li>
              </ul>
            </div>

            <div className="skill-category">
              <h3>Frameworks & Tools</h3>
              <ul>
                <li>React</li>
                <li>Vite</li>
                <li>Git | GitHub</li>
              </ul>
            </div>

          </div>
        </section>

        <section id="contact" className="section">
          <h2>Get In Touch</h2>
          <p>Feel free to reach out</p>
          <a href="mailto:florincedric@gmail.com" className="btn primary-btn">florincedric@gmail.com</a>
        </section>
      </main>

      <footer className="site-footer">
        <p>© {new Date().getFullYear()} Cedric Florin.</p>
      </footer>

    </div>
  )
}