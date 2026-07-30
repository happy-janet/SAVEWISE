import { Outlet, Links, Scripts, Link } from "react-router";
import "./app.css";

export default function Root() {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <title>SaveWise</title>
        <Links />
      </head>
      <body>
        <div className="site-shell">
          <header className="site-header">
            <div className="brand-group">
              <div className="site-logo">
                <span className="logo-mark">SW</span>
                SaveWise
              </div>
              <p className="logo-tag">Modern savings for strong communities.</p>
            </div>
            <nav className="site-nav">
              <Link to="/">Home</Link>
              <Link to="/features">Features</Link>
              <Link to="/benefits">Benefits</Link>
              <Link to="/contact">Contact</Link>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/app-manager">Manager</Link>
              <Link to="/member">Member</Link>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </nav>
          </header>

          <main className="page-content">
            <Outlet />
          </main>

          <footer className="site-footer">
            <div className="footer-wrapper">
              <div>
                <div className="site-logo">
                  <span className="logo-mark">SW</span>
                  SaveWise
                </div>
                <p>Secure savings, loan workflows, and member operations powered by beautiful insights.</p>
              </div>
              <div className="footer-links">
                <Link to="/features">Features</Link>
                <Link to="/benefits">Benefits</Link>
                <Link to="/contact">Contact</Link>
              </div>
            </div>
            <p className="footer-copy">© 2026 SaveWise. Built for thriving groups and modern leaders.</p>
          </footer>
        </div>
        <Scripts />
      </body>
    </html>
  );
}