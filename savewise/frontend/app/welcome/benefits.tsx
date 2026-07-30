import { Link } from "react-router";

export default function Benefits() {
  return (
    <>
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
          <div className="hero-panel">
            <span className="hero-pill">Community-first design</span>
            <div className="panel-grid">
              <article className="panel-card">
                <span className="panel-icon">💡</span>
                <h3>Clear oversight</h3>
                <p>See every contribution, repayment, and approval in one place.</p>
              </article>
              <article className="panel-card">
                <span className="panel-icon">🤝</span>
                <h3>Member trust</h3>
                <p>Improve confidence with transparent updates and reliable reports.</p>
              </article>
              <article className="panel-card">
                <span className="panel-icon">⚡</span>
                <h3>Less admin work</h3>
                <p>Automated workflows remove repeated tasks so teams can focus on growth.</p>
              </article>
            </div>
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
    </>
  );
}
