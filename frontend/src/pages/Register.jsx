import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserPlus, AlertCircle } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    role: 'Citizen',
    age: 24,
    gender: 'Female',
    occupation: 'Student',
    incomeCategory: 'Low',
    socialCategory: 'OBC',
    state: 'Uttar Pradesh',
    district: 'Lucknow'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await register(formData);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ padding: '60px 20px', maxWidth: '640px' }}>
      <div className="glass-card" style={{ padding: '36px' }}>
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{
            width: '56px',
            height: '56px',
            borderRadius: '16px',
            background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '16px',
            boxShadow: '0 6px 16px rgba(249, 115, 22, 0.4)'
          }}>
            <UserPlus size={28} color="#fff" />
          </div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#fff' }}>Citizen Registration</h2>
          <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginTop: '6px' }}>
            Enter your details to receive customized AI welfare scheme matches
          </p>
        </div>

        {error && (
          <div className="glass-panel" style={{ padding: '12px 16px', marginBottom: '20px', borderColor: '#f87171', color: '#f87171', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
            <AlertCircle size={18} /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div className="form-group" style={{ gridColumn: 'span 2' }}>
            <label className="form-label">Full Name</label>
            <input type="text" name="fullName" className="form-input" placeholder="e.g. Ramesh Kumar" value={formData.fullName} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input type="email" name="email" className="form-input" placeholder="name@example.com" value={formData.email} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label className="form-label">Mobile Number</label>
            <input type="tel" name="phone" className="form-input" placeholder="10-digit phone" value={formData.phone} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input type="password" name="password" className="form-input" placeholder="••••••••" value={formData.password} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label className="form-label">Account Role</label>
            <select name="role" className="form-select" value={formData.role} onChange={handleChange}>
              <option value="Citizen">Citizen</option>
              <option value="Officer">Government Officer</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Age</label>
            <input type="number" name="age" className="form-input" value={formData.age} onChange={handleChange} min="10" max="100" />
          </div>

          <div className="form-group">
            <label className="form-label">Gender</label>
            <select name="gender" className="form-select" value={formData.gender} onChange={handleChange}>
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Occupation</label>
            <select name="occupation" className="form-select" value={formData.occupation} onChange={handleChange}>
              <option value="Student">Student</option>
              <option value="Farmer">Farmer</option>
              <option value="Self-Employed">Self-Employed / Business</option>
              <option value="Street Vendor">Street Vendor / Trader</option>
              <option value="Unemployed">Unemployed / Job Seeker</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Annual Income Tier</label>
            <select name="incomeCategory" className="form-select" value={formData.incomeCategory} onChange={handleChange}>
              <option value="Low">Low (&lt; ₹2.5 Lakhs)</option>
              <option value="Medium">Medium (₹2.5L - ₹8 Lakhs)</option>
              <option value="High">High (&gt; ₹8 Lakhs)</option>
            </select>
          </div>

          <div className="form-group" style={{ gridColumn: 'span 2' }}>
            <button type="submit" className="btn btn-accent" style={{ width: '100%', padding: '12px' }} disabled={loading}>
              {loading ? 'Creating Profile...' : 'Complete Citizen Registration'}
            </button>
          </div>
        </form>

        <div style={{ marginTop: '20px', textAlign: 'center', fontSize: '0.9rem', color: '#94a3b8' }}>
          Already have an account? <Link to="/login" style={{ color: '#60a5fa', fontWeight: 600 }}>Login here</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
