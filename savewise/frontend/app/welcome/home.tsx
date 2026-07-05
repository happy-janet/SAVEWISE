import { Link } from "react-router";

export default function Home() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="site-logo">SaveWise</div>
        <nav className="site-nav">
          <Link to="/features">Features</Link>
          <Link to="/benefits">Benefits</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </nav>
      </header>

      <main className="hero">
        <div className="hero-left">
          <span className="hero-eyebrow">Trusted by community leaders</span>
          <h1 className="hero-heading">Turn your savings program into a simple, modern experience.</h1>
          <p className="hero-copy">
            SaveWise helps communities manage member contributions, loan approvals, and repayments with a clean, mobile-first interface that works beautifully on every device.
          </p>

          <div className="hero-actions">
            <Link to="/features" className="btn btn-primary">Explore features</Link>
            <Link to="/contact" className="btn btn-secondary">Book a demo</Link>
          </div>

          <div className="hero-stats">
            <div className="stat-box">
              <p className="stat-number">120+</p>
              <p className="stat-label">Groups onboarded</p>
            </div>
            <div className="stat-box">
              <p className="stat-number">98%</p>
              <p className="stat-label">Approval speed</p>
            </div>
            <div className="stat-box">
              <p className="stat-number">4.9/5</p>
              <p className="stat-label">Member satisfaction</p>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-media">
            <div className="hero-frame">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
                alt="Community finance dashboard on a laptop"
                className="hero-image"
              />
              <div className="hero-pill">Live insight panel</div>
            </div>
          </div>

          <div className="hero-summary">
            <span className="hero-pill">Built for every screen</span>
            <p>
              A trusted client experience that adapts to mobile and desktop, giving your community instant access to savings and lending workflows.
            </p>
          </div>
        </div>
      </main>

      <section id="features" className="section features">
        <div className="section-header">
          <span className="section-eyebrow">Core capabilities</span>
          <h2>Everything teams need to manage savings, members, and loans with confidence.</h2>
        </div>

        <div className="feature-grid">
          <article className="feature-card">
            <div className="feature-icon">👥</div>
            <h3>Member hub</h3>
            <p>Keep member records secure, organized, and easy to access across every group and savings program.</p>
          </article>
          <article className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Savings tracking</h3>
            <p>Track contributions, balances, and progress with clear summaries designed for daily use.</p>
          </article>
          <article className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Loan workflows</h3>
            <p>Manage applications, approvals, and repayments in a streamlined, transparent flow.</p>
          </article>
        </div>
      </section>

      <section id="benefits" className="section benefits">
        <div className="benefit-card">
          <strong>Fast onboarding</strong>
          <p>Launch groups quickly with intuitive setup and easy member enrollment.</p>
        </div>
        <div className="benefit-card">
          <strong>Automatic updates</strong>
          <p>Keep contributions, approvals, and balances current without manual work.</p>
        </div>
        <div className="benefit-card">
          <strong>Secure control</strong>
          <p>Member data and financial activity are protected in a stable, trustworthy platform.</p>
        </div>
      </section>

      <section id="contact" className="section cta-section">
        <div className="cta-copy">
          <span className="section-eyebrow">Ready to launch?</span>
          <h2>Bring user-friendly financial control to your community.</h2>
          <p>Start with a polished platform that feels powerful on desktop and effortless on mobile.</p>
        </div>
        <a href="#" className="btn btn-primary">Start now</a>
      </section>

      <footer id="footer" className="site-footer">
        <div className="footer-wrapper">
          <div>
            <div className="site-logo">SaveWise</div>
            <p>Secure, modern savings and loan management for trusted community programs.</p>
          </div>
          <div className="footer-links">
            <a href="#features">Features</a>
            <a href="#benefits">Benefits</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
        <p className="footer-copy">© 2026 SaveWise. Built for strong, thriving communities.</p>
      </footer>
    </div>
  );
}
