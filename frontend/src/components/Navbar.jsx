import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sparkles, User, LogOut, ShieldAlert, Award, Home, Search, MessageSquarePlus, BarChart3, ChevronDown, CreditCard } from 'lucide-react';

const Navbar = ({ language, setLanguage }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="glass-card" style={{ borderRadius: 0, borderTop: 'none', borderLeft: 'none', borderRight: 'none', position: 'sticky', top: 0, zIndex: 100 }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px' }}>
        {/* Brand Logo */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #f97316 0%, #2563eb 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 14px rgba(249, 115, 22, 0.4)'
          }}>
            <Sparkles size={24} color="#ffffff" />
          </div>
          <div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.5px' }}>
              Jan Sahayak <span style={{ color: '#60a5fa' }}>AI</span>
            </div>
            <div style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 600 }}>
              Intelligent Citizen Service Platform
            </div>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <Link to="/" style={{ color: '#e2e8f0', textDecoration: 'none', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Home size={18} /> Home
          </Link>
          <Link to="/recommend" style={{ color: '#e2e8f0', textDecoration: 'none', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Sparkles size={18} color="#fb923c" /> AI Recommender
          </Link>
          <Link to="/janaadhaar" style={{ color: '#38bdf8', textDecoration: 'none', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <CreditCard size={18} color="#38bdf8" /> Jan Aadhaar Verification
          </Link>
          <Link to="/schemes" style={{ color: '#e2e8f0', textDecoration: 'none', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Search size={18} /> Schemes Directory
          </Link>
          <Link to="/grievances" style={{ color: '#e2e8f0', textDecoration: 'none', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <ShieldAlert size={18} /> Grievance Portal
          </Link>
          {user && user.role === 'Admin' && (
            <Link to="/admin" style={{ color: '#c084fc', textDecoration: 'none', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
              <BarChart3 size={18} /> Admin Analytics
            </Link>
          )}
          {user && user.role === 'Officer' && (
            <Link to="/officer" style={{ color: '#38bdf8', textDecoration: 'none', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Award size={18} /> Officer Dashboard
            </Link>
          )}
        </nav>

        {/* Right Action Controls: Language + Auth */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {/* Language Selector */}
          <select 
            value={language} 
            onChange={(e) => setLanguage(e.target.value)}
            className="form-select"
            style={{ width: 'auto', padding: '6px 12px', fontSize: '0.85rem' }}
          >
            <option value="en">English (EN)</option>
            <option value="hi">हिंदी (Hindi)</option>
            <option value="bn">বাংলা (Bengali)</option>
            <option value="mr">मराठी (Marathi)</option>
            <option value="ta">தமிழ் (Tamil)</option>
          </select>

          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Link to="/dashboard" className="glass-panel" style={{ padding: '6px 14px', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px', color: '#f8fafc' }}>
                <User size={18} color="#60a5fa" />
                <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{user.fullName}</span>
                <span className={`badge ${user.role === 'Admin' ? 'badge-purple' : user.role === 'Officer' ? 'badge-info' : 'badge-success'}`}>
                  {user.role}
                </span>
              </Link>
              <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '8px 12px' }} title="Logout">
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '10px' }}>
              <Link to="/login" className="btn btn-secondary">Login</Link>
              <Link to="/register" className="btn btn-primary">Register</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
