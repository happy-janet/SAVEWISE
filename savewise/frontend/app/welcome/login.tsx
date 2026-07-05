import { Link, useNavigate } from "react-router";
import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email || !password) {
      setError('Please provide email and password');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('http://localhost:3000/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Login failed');
      localStorage.setItem('token', data.token);
      navigate('/');
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="site-logo">SaveWise</div>
        <nav className="site-nav">
          <Link to="/">Home</Link>
          <Link to="/features">Features</Link>
          <Link to="/benefits">Benefits</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/register">Register</Link>
        </nav>
      </header>

      <main className="section auth-page">
        <div className="auth-card">
          <div className="section-header">
            <span className="section-eyebrow">Login</span>
            <h1>Access your SaveWise dashboard.</h1>
            <p className="hero-copy">Enter your credentials to manage your community savings and loan workflows.</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {error && <div style={{ color: '#fca5a5' }}>{error}</div>}
            <div className="field-group">
              <label htmlFor="login-email">Email</label>
              <input id="login-email" name="email" type="email" className="form-input" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>

            <div className="field-group">
              <label htmlFor="login-password">Password</label>
              <input id="login-password" name="password" type="password" className="form-input" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>

            <div className="auth-actions">
              <button type="submit" className="btn btn-primary form-submit" disabled={loading}>{loading? 'Signing in...':'Login'}</button>
              <a href="mailto:hello@savewise.example" className="btn btn-secondary">Need help?</a>
            </div>
          </form>
        </div>

        <aside className="auth-aside">
          <div className="info-card">
            <h3>New here?</h3>
            <p>Create an account to keep savings, members, and loans secure in one beautiful platform.</p>
            <Link to="/register" className="btn btn-primary form-submit">Register now</Link>
          </div>
        </aside>
      </main>
    </div>
  );
}
