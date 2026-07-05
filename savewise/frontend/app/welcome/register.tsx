import { Link, useNavigate } from "react-router";
import { useState } from "react";

export default function Register() {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name || !email || !password) {
      setError('Please fill required fields');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('http://localhost:3000/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, organization, email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Registration failed');
      localStorage.setItem('token', data.token);
      navigate('/');
    } catch (err: any) {
      setError(err.message || 'Registration failed');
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
          <Link to="/login">Login</Link>
        </nav>
      </header>

      <main className="section auth-page">
        <div className="auth-card">
          <div className="section-header">
            <span className="section-eyebrow">Register</span>
            <h1>Create your SaveWise account.</h1>
            <p className="hero-copy">Set up your account to begin managing savings, loans, and member activity in one secure place.</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {error && <div style={{ color: '#fca5a5' }}>{error}</div>}
            <div className="field-group">
              <label htmlFor="register-name">Full name</label>
              <input id="register-name" name="name" type="text" className="form-input" placeholder="Your full name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>

            <div className="field-group">
              <label htmlFor="register-email">Email</label>
              <input id="register-email" name="email" type="email" className="form-input" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>

            <div className="field-group">
              <label htmlFor="register-organization">Organization</label>
              <input id="register-organization" name="organization" type="text" className="form-input" placeholder="Your group or organization" value={organization} onChange={(e) => setOrganization(e.target.value)} />
            </div>

            <div className="field-group">
              <label htmlFor="register-password">Create password</label>
              <input id="register-password" name="password" type="password" className="form-input" placeholder="Choose a strong password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>

            <div className="field-group">
              <label htmlFor="register-password-confirm">Confirm password</label>
              <input id="register-password-confirm" name="passwordConfirm" type="password" className="form-input" placeholder="Re-enter password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
            </div>

            <button type="submit" className="btn btn-primary form-submit" disabled={loading}>{loading? 'Creating...':'Create account'}</button>
          </form>
        </div>

        <aside className="auth-aside">
          <div className="info-card">
            <h3>Why SaveWise?</h3>
            <p>Get secure member management, real-time savings visibility, and loan workflow clarity in one organized platform.</p>
            <Link to="/login" className="btn btn-secondary form-submit">Already have an account?</Link>
          </div>
        </aside>
      </main>
    </div>
  );
}
