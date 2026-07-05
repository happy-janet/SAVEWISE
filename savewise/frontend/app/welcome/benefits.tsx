import { Link } from "react-router";

export default function Benefits() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="site-logo">SaveWise</div>
        <nav className="site-nav">
          <Link to="/">Home</Link>
          <Link to="/features">Features</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </nav>
      </header>

      <main className="hero">
        <div className="hero-left">
          <span className="hero-eyebrow">Benefits</span>
          <h1 className="hero-heading">Save time, reduce risk, and give members more confidence.</h1>
          <p className="hero-copy">
            SaveWise is designed to help your group stay aligned, protect financial data, and remove the friction from savings and lending operations.
          </p>
          <div className="hero-actions">
            <Link to="/contact" className="btn btn-primary">Get started</Link>
            <Link to="/features" className="btn btn-secondary">Explore features</Link>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-media">
            <div className="hero-frame">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80"
                alt="Team celebrating success"
                className="hero-image"
              />
              <div className="hero-pill">Community-first design</div>
            </div>
          </div>
          <div className="hero-summary">
            <span className="hero-pill">Built for impact</span>
            <p>
              Help leaders make quicker decisions, reduce errors, and focus on growth instead of spreadsheet headaches.
            </p>
          </div>
        </div>
      </main>

      <section className="section benefits">
        <div className="benefit-card">
          <strong>Clear oversight</strong>
          <p>See every contribution, repayment, and approval in one place, so your team can move faster.</p>
        </div>
        <div className="benefit-card">
          <strong>Better member trust</strong>
          <p>Members feel confident with transparent tracking and up-to-date savings information.</p>
        </div>
        <div className="benefit-card">
          <strong>Less admin work</strong>
          <p>Automated workflows remove repeated tasks and keep your focus on relationships instead of paperwork.</p>
        </div>
      </section>
    </div>
  );
}
