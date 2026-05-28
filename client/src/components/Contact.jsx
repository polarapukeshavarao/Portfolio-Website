function Contact({ about }) {
  return (
    <section className="section" id="contact">
      <div className="section-title">
        <span>Contact</span>
        <h2>Let's Work Together</h2>
      </div>
      <div className="contact-grid">
        <div className="contact-card">
          <h3>Get in touch</h3>
          <p>{about?.email || 'youremail@example.com'}</p>
          <p>{about?.location || 'Remote / Your City'}</p>
        </div>
        <form className="contact-form">
          <label>
            Name
            <input type="text" placeholder="Your name" />
          </label>
          <label>
            Email
            <input type="email" placeholder="you@example.com" />
          </label>
          <label>
            Message
            <textarea placeholder="Tell me about your project" rows="5" />
          </label>
          <button type="button" className="button primary">Send Message</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
