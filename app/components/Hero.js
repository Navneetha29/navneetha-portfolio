export default function Hero() {
  return (
    <section id="hero">
      <div className="container hero-wrapper">

        <div className="hero-content">
          <h1>
            Hi, I'm <span className="highlight">Navneetha Reddy</span>
          </h1>

          <p className="hero-subtitle">
            Full Stack Developer | AI Enthusiast | Problem Solver
          </p>

          <div className="hero-buttons">
            <a href="/Navneetha_Reddy_Resume.pdf" className="btn-primary">
              View Resume
            </a>

            <a href="https://github.com/Navneetha29" target="_blank" className="btn-outline">
              GitHub
            </a>

            <a href="https://linkedin.com/in/navneetha-reddy-b0a589284" target="_blank" className="btn-outline">
              LinkedIn
            </a>
          </div>

          <div className="contact-info">
            <p>📧 navneethareddy59@gmail.com</p>
            <p>📞 9606996875</p>
          </div>
        </div>

      </div>
    </section>
  );
}