export default function HeroSection({ personalInfo }) {
  return (
    <header id="about" className="hero-section">
      <div className="container center-text">
        <div className="availability-badge">Available for Hire</div>
        <h1>{personalInfo.name}</h1>
        <p className="subtitle">{personalInfo.title}</p>
        <p className="summary">{personalInfo.summary}</p>
        <div className="hero-buttons">
          <a href="#contact" className="btn btn-primary">Get in Touch</a>
          <a href="#experience" className="btn btn-secondary">View Work</a>
        </div>
      </div>
    </header>
  );
}

