import { Link } from "react-router";

export default function Contact() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="site-logo">SaveWise</div>
        <nav className="site-nav">
          <Link to="/">Home</Link>
          <Link to="/features">Features</Link>
          <Link to="/benefits">Benefits</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </nav>
      </header>

      <main className="hero">
        <div className="hero-left">
          <span className="hero-eyebrow">Contact</span>
          <h1 className="hero-heading">Talk to us about creating a stronger financial experience.</h1>
          <p className="hero-copy">
            Let SaveWise help your community streamline savings, lending, and member engagement with a secure, beautifully designed platform.
          </p>
          <div className="hero-actions">
            <Link to="#contact-form" className="btn btn-primary">Send a message</Link>
            <a href="mailto:hello@savewise.example" className="btn btn-secondary">Email us</a>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-media">
            <div className="hero-frame">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80"
                alt="Professional team collaborating on customer support"
                className="hero-image"
              />
              <div className="hero-pill">Dedicated support</div>
            </div>
          </div>
          <div className="hero-summary">
            <span className="hero-pill">Fast, friendly guidance</span>
            <p>
              We’ll connect you with the right team member and help you get a tailored plan for your savings program.
            </p>
          </div>
        </div>
      </main>

      <section id="contact-form" className="section contact-section">
        <div className="contact-panel">
          <div className="section-header">
            <span className="section-eyebrow">Get in touch</span>
            <h2>Send us a message and we’ll respond within one business day.</h2>
          </div>

          <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
            <div className="field-group">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" type="text" className="form-input" placeholder="Your name" />
            </div>

            <div className="field-group">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" className="form-input" placeholder="you@example.com" />
            </div>

            <div className="field-group">
              <label htmlFor="organization">Organization</label>
              <input id="organization" name="organization" type="text" className="form-input" placeholder="Your group or organization" />
            </div>

            <div className="field-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows={6} className="form-textarea" placeholder="Tell us what you need."></textarea>
            </div>

            <button type="submit" className="btn btn-primary form-submit">Send message</button>
          </form>
        </div>

        <aside className="contact-info">
          <div className="section-header">
            <h2>Contact details</h2>
          </div>

          <div className="info-card">
            <h3>Email</h3>
            <p>hello@savewise.example</p>
          </div>
          <div className="info-card">
            <h3>Phone</h3>
            <p>+1 (555) 123-4567</p>
          </div>
          <div className="info-card">
            <h3>Office hours</h3>
            <p>Mon–Fri · 9:00am–6:00pm</p>
          </div>
        </aside>
      </section>
    </div>
  );
}
