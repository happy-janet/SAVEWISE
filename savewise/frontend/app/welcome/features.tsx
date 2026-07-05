import { Link } from "react-router";

export default function Features() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="site-logo">SaveWise</div>
        <nav className="site-nav">
          <Link to="/">Home</Link>
          <Link to="/benefits">Benefits</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </nav>
      </header>

      <main className="hero">
        <div className="hero-left">
          <span className="hero-eyebrow">Features</span>
          <h1 className="hero-heading">Powerful tools for seamless savings and loan operations.</h1>
          <p className="hero-copy">
            Discover the features that make SaveWise the easiest way to manage members, track contributions, and run transparent loan workflows.
          </p>
          <div className="hero-actions">
            <Link to="/contact" className="btn btn-primary">Talk to sales</Link>
            <Link to="/benefits" className="btn btn-secondary">See benefits</Link>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-media">
            <div className="hero-frame">
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80"
                alt="Team reviewing financial dashboards"
                className="hero-image"
              />
              <div className="hero-pill">Feature spotlight</div>
            </div>
          </div>
          <div className="hero-summary">
            <span className="hero-pill">Designed for growing organizations</span>
            <p>
              Each feature is built to reduce manual work and increase visibility across your savings groups and loan programs.
            </p>
          </div>
        </div>
      </main>

      <section className="section features">
        <div className="section-header">
          <h2>What you get with SaveWise</h2>
        </div>
        <div className="feature-grid">
          <article className="feature-card">
            <div className="feature-icon">🧾</div>
            <h3>Contribution tracking</h3>
            <p>Automatically capture member savings and contribution history with simple reports for every cycle.</p>
          </article>
          <article className="feature-card">
            <div className="feature-icon">📁</div>
            <h3>Member management</h3>
            <p>Maintain secure profiles, group roles, and contact details for every participant in your program.</p>
          </article>
          <article className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Loan approvals</h3>
            <p>Streamline requests, review terms, and issue repayments with transparent audit trails for every loan.</p>
          </article>
        </div>
      </section>
    </div>
  );
}
