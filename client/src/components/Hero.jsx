function Hero({ about }) {
  return (
    <section className="hero-section" id="hero">
      <div>
        <p className="eyebrow">Hello, I'm</p>
        <h1>{about?.name || 'Your Name'}</h1>
        <p className="hero-copy">
          {about?.description || 'I build responsive and performant web applications using modern tools and frameworks.'}
        </p>
        <div className="hero-actions">
          <a href="#projects" className="button primary">View Projects</a>
          <a href="#contact" className="button secondary">Contact Me</a>
        </div>
      </div>
      <div className="hero-card">
        <p className="hero-card-title">Full-Stack Developer</p>
        <p>{about?.role || 'React, Node.js, MongoDB'}</p>
      </div>
    </section>
  );
}

export default Hero;
