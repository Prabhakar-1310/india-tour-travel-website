import React, { useState } from 'react';
import { X, Compass } from 'lucide-react';
import { BRAND } from '../config/brand';

export default function AuthModal({
  initialMode = 'login',
  notice = '',
  onClose,
  onLogin,
  onRegister,
}) {
  const [mode, setMode] = useState(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const fillDemo = () => {
    setMode('login');
    setEmail('demo@safarly.in');
    setPassword('Password123');
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (mode === 'login') {
      const res = onLogin({ email, password });
      if (res?.error) setError(res.error);
    } else {
      if (name.trim().length < 2) {
        setError('Please enter your full name.');
        return;
      }
      if (password.length < 6) {
        setError('Password must be at least 6 characters.');
        return;
      }
      const res = onRegister({ name, email, password, phone });
      if (res?.error) setError(res.error);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-panel narrow"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Close"
          style={{ position: 'absolute', top: '1rem', right: '1rem' }}
        >
          <X size={18} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.35rem' }}>
          <div className="brand-mark" style={{ width: 34, height: 34 }}>
            <Compass size={17} />
          </div>
          <span className="brand-name" style={{ fontSize: '1.55rem' }}>
            {BRAND.name}
          </span>
        </div>

        <p style={{ margin: '0.2rem 0 0', fontSize: '0.88rem', color: 'var(--ink-soft)' }}>
          {notice || 'Save favorite itineraries and manage your tour quote requests.'}
        </p>

        <div className="auth-tabs">
          <button
            className={`auth-tab ${mode === 'login' ? 'active' : ''}`}
            onClick={() => {
              setMode('login');
              setError('');
            }}
          >
            Sign In
          </button>
          <button
            className={`auth-tab ${mode === 'signup' ? 'active' : ''}`}
            onClick={() => {
              setMode('signup');
              setError('');
            }}
          >
            Create Account
          </button>
        </div>

        {mode === 'login' && (
          <div className="demo-hint">
            <span>
              <strong>Demo:</strong> demo@safarly.in / Password123
            </span>
            <button type="button" className="btn btn-outline btn-sm" onClick={fillDemo}>
              Fill
            </button>
          </div>
        )}

        {error && <div className="alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          {mode === 'signup' && (
            <div className="form-field">
              <label htmlFor="auth-name">Full Name</label>
              <input
                id="auth-name"
                type="text"
                autoComplete="name"
                className="form-control"
                placeholder="Priya Nair"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          )}

          <div className="form-field">
            <label htmlFor="auth-email">Email Address</label>
            <input
              id="auth-email"
              type="email"
              autoComplete="email"
              className="form-control"
              placeholder="you@example.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {mode === 'signup' && (
            <div className="form-field">
              <label htmlFor="auth-phone">Phone (Optional)</label>
              <input
                id="auth-phone"
                type="tel"
                autoComplete="tel"
                className="form-control"
                placeholder="+91 98..."
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          )}

          <div className="form-field">
            <label htmlFor="auth-password">Password</label>
            <input
              id="auth-password"
              type="password"
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              className="form-control"
              placeholder="••••••••"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '0.35rem' }}>
            {mode === 'login' ? 'Sign In' : 'Create Free Account'}
          </button>
        </form>
        <p style={{ fontSize: '0.74rem', color: 'var(--ink-muted)', textAlign: 'center', margin: '0.9rem 0 0' }}>
          Accounts and bookings are saved locally in your browser for this demo.
        </p>
      </div>
    </div>
  );
}
