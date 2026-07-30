import { Link } from "react-router";

export default function Home() {
  return (
    <>
      <main className="hero">
        <div className="hero-left">
          <span className="hero-badge">New premium experience</span>
          <h1 className="hero-heading">A standout savings platform for stronger communities.</h1>
          <p className="hero-copy">
            SaveWise transforms savings, loan approvals, and member management into a polished digital workflow that feels effortless on every device.
          </p>

          <div className="hero-actions">
            <Link to="/register" className="btn btn-primary">Get started</Link>
            <Link to="/features" className="btn btn-secondary">See the product</Link>
          </div>

          <div className="hero-stat-strip">
            <div className="stat-box">
              <p className="stat-number">180+</p>
              <p className="stat-label">Trusted communities</p>
            </div>
            <div className="stat-box">
              <p className="stat-number">24h</p>
              <p className="stat-label">Approval cycle</p>
            </div>
            <div className="stat-box">
              <p className="stat-number">99%</p>
              <p className="stat-label">Data accuracy</p>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-dashboard">
            <div className="dashboard-header">
              <div>
                <p className="dashboard-label">SaveWise Control Center</p>
                <h3>Live savings & member insights</h3>
              </div>
              <span className="dashboard-status">Active</span>
            </div>

            <div className="dashboard-grid">
              <div className="dashboard-metric">
                <p>Member growth</p>
                <strong>+28%</strong>
              </div>
              <div className="dashboard-metric accent">
                <p>Repayment rate</p>
                <strong>96%</strong>
              </div>
              <div className="dashboard-metric">
                <p>Weekly approvals</p>
                <strong>124</strong>
              </div>
            </div>

            <div className="dashboard-graph">
              <div className="graph-bar large" />
              <div className="graph-bar medium" />
              <div className="graph-bar small" />
            </div>
          </div>

          <div className="hero-features">
            <div className="hero-feature-pill">Real-time loan approvals</div>
            <div className="hero-feature-pill">Trusted member workflows</div>
            <div className="hero-feature-pill">Secure mobile-first access</div>
          </div>
        </div>
      </main>

      <section id="features" className="section features">
        <div className="section-header">
          <span className="section-eyebrow">Core capabilities</span>
          <h2>Modern savings operations built for speed, control, and clarity.</h2>
        </div>

        <div className="feature-grid">
          <article className="feature-card">
            <div className="feature-icon">👥</div>
            <h3>Member intelligence</h3>
            <p>Keep every profile, balance, and transaction detail organized in one secure hub.</p>
          </article>
          <article className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Smart savings flows</h3>
            <p>Track contributions, balances, and goals with fast summaries that reduce manual work.</p>
          </article>
          <article className="feature-card">
            <div className="feature-icon">📈</div>
            <h3>Transparent lending</h3>
            <p>Simplify applications, approvals, and repayments with clear modern workflows.</p>
          </article>
        </div>
      </section>

      <section id="benefits" className="section impact">
        <article className="impact-card">
          <strong>Launch fast</strong>
          <p>Onboard programs quickly with an intuitive setup experience that feels familiar from day one.</p>
        </article>
        <article className="impact-card">
          <strong>Stay aligned</strong>
          <p>Keep leaders and members in sync with centralized reporting and automatic updates.</p>
        </article>
        <article className="impact-card">
          <strong>Secure by design</strong>
          <p>Protect every contribution and approval with built-in controls and audit-ready records.</p>
        </article>
      </section>

      <section id="contact" className="section cta-section">
        <div className="cta-copy">
          <span className="section-eyebrow">Ready for something better?</span>
          <h2>Give your community a savings platform that feels premium and powerful.</h2>
          <p>From member contributions to repayment tracking, SaveWise makes every step faster and more beautiful.</p>
        </div>
        <Link to="/register" className="btn btn-primary">Launch your group</Link>
      </section>
    </>
  );
}
