import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogIn, Sparkles, UserCheck, ShieldAlert, Award, AlertCircle } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = await login({ email, password });
      if (data.user.role === 'Admin') {
        navigate('/admin');
      } else if (data.user.role === 'Officer') {
        navigate('/officer');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please verify credentials.');
    } finally {
      setLoading(false);
    }
  };

  // Quick Auto-fill Demo Accounts
  const handleQuickLogin = (demoEmail, demoRole) => {
    setEmail(demoEmail);
    setPassword('password123');
  };

  return (
    <div className="container" style={{ padding: '60px 20px', maxWidth: '480px' }}>
      <div className="glass-card" style={{ padding: '36px' }}>
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{
            width: '56px',
            height: '56px',
            borderRadius: '16px',
            background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '16px',
            boxShadow: '0 6px 16px rgba(37, 99, 235, 0.4)'
          }}>
            <LogIn size={28} color="#fff" />
          </div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#fff' }}>Citizen & Officer Login</h2>
          <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginTop: '6px' }}>
            Access personalized scheme recommendations & grievances
          </p>
        </div>

        {error && (
          <div className="glass-panel" style={{ padding: '12px 16px', marginBottom: '20px', borderColor: '#f87171', color: '#f87171', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
            <AlertCircle size={18} /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email or Registered Mobile</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g. citizen@jansahayak.in"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '12px', marginTop: '12px' }} disabled={loading}>
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>

        {/* Instant Demo Accounts Helper */}
        <div style={{ marginTop: '28px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '20px' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#94a3b8', marginBottom: '12px', textAlign: 'center' }}>
            ⚡ Quick 1-Click Demo Logins:
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <button 
              type="button" 
              className="btn btn-secondary" 
              style={{ fontSize: '0.825rem', padding: '8px', justifyContent: 'flex-start' }}
              onClick={() => handleQuickLogin('citizen@jansahayak.in', 'Citizen')}
            >
              <UserCheck size={16} color="#34d399" /> Citizen Demo: citizen@jansahayak.in
            </button>
            <button 
              type="button" 
              className="btn btn-secondary" 
              style={{ fontSize: '0.825rem', padding: '8px', justifyContent: 'flex-start' }}
              onClick={() => handleQuickLogin('officer@jansahayak.in', 'Officer')}
            >
              <Award size={16} color="#38bdf8" /> Nodal Officer Demo: officer@jansahayak.in
            </button>
            <button 
              type="button" 
              className="btn btn-secondary" 
              style={{ fontSize: '0.825rem', padding: '8px', justifyContent: 'flex-start' }}
              onClick={() => handleQuickLogin('admin@jansahayak.in', 'Admin')}
            >
              <ShieldAlert size={16} color="#c084fc" /> Admin Demo: admin@jansahayak.in
            </button>
          </div>
        </div>

        <div style={{ marginTop: '20px', textAlign: 'center', fontSize: '0.9rem', color: '#94a3b8' }}>
          New citizen? <Link to="/register" style={{ color: '#60a5fa', fontWeight: 600 }}>Create Account</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
