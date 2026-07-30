import { Link } from "react-router";

export default function Features() {
  return (
    <>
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
          <div className="hero-panel">
            <span className="hero-pill">Feature spotlight</span>
            <div className="panel-grid">
              <article className="panel-card">
                <span className="panel-icon">🧾</span>
                <h3>Contribution logging</h3>
                <p>Capture and report every member contribution automatically.</p>
              </article>
              <article className="panel-card">
                <span className="panel-icon">⚙️</span>
                <h3>Workflow automation</h3>
                <p>Reduce manual steps across savings cycles and loan approvals.</p>
              </article>
              <article className="panel-card">
                <span className="panel-icon">🔒</span>
                <h3>Secure control</h3>
                <p>Protect your group's data with access controls built for trust.</p>
              </article>
            </div>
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
    </>
  );
}
