import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Sparkles, ShieldAlert, FileText, Bell, CheckCircle2, Clock, ChevronRight } from 'lucide-react';
import { schemeAPI, grievanceAPI } from '../services/api';
import SchemeCard from '../components/SchemeCard';

const CitizenDashboard = () => {
  const { user } = useAuth();
  const [recommendations, setRecommendations] = useState([]);
  const [grievances, setGrievances] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      // Fetch AI recommendations for logged in user profile
      schemeAPI.getRecommendations({
        age: user.age || 22,
        gender: user.gender || 'Female',
        occupation: user.occupation || 'Student',
        incomeCategory: user.incomeCategory || 'Low',
        socialCategory: user.socialCategory || 'OBC',
        state: user.state || 'Uttar Pradesh',
        familyMembers: 4
      })
      .then(res => {
        if (res.data.success) {
          setRecommendations(res.data.recommendations.slice(0, 2));
        }
      })
      .catch(console.error);

      // Fetch active user grievances
      grievanceAPI.getGrievances()
        .then(res => {
          if (res.data.success) {
            setGrievances(res.data.grievances);
          }
        })
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [user]);

  if (!user) {
    return (
      <div className="container" style={{ padding: '80px 20px', textAlign: 'center' }}>
        <h2 style={{ color: '#fff' }}>Please login to view your Citizen Dashboard</h2>
        <Link to="/login" className="btn btn-primary" style={{ marginTop: '16px' }}>Go to Login</Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      {/* Profile Welcome Header */}
      <div className="glass-card" style={{ padding: '32px', marginBottom: '32px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '20px' }}>
        <div>
          <div className="badge badge-success" style={{ marginBottom: '10px' }}>
            <User size={14} /> Citizen Profile
          </div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#fff' }}>
            Welcome back, {user.fullName}!
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '0.95rem', marginTop: '4px' }}>
            District: <strong style={{ color: '#cbd5e1' }}>{user.district || 'Lucknow'}</strong> | State: <strong style={{ color: '#cbd5e1' }}>{user.state || 'Uttar Pradesh'}</strong>
          </p>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <Link to="/recommend" className="btn btn-accent">
            <Sparkles size={18} /> Update AI Recommender Profile
          </Link>
          <Link to="/grievances" className="btn btn-secondary">
            <ShieldAlert size={18} /> Lodge New Grievance
          </Link>
        </div>
      </div>

      {/* Notifications Banner */}
      <div className="glass-panel" style={{ padding: '16px 20px', marginBottom: '32px', borderLeft: '4px solid #f97316', display: 'flex', alignItems: 'center', gap: '14px' }}>
        <Bell color="#f97316" size={24} />
        <div>
          <strong style={{ color: '#fff', fontSize: '0.95rem' }}>DBT & NSP Scholarship Notification 2026:</strong>
          <span style={{ color: '#cbd5e1', fontSize: '0.9rem', marginLeft: '8px' }}>
            Post-Matric OBC scholarship verification is currently active. Ensure your bank account has Aadhaar e-KYC enabled.
          </span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
        {/* Left Column: Personal Scheme Recommendations Summary */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles color="#fb923c" size={22} /> Recommended For You
            </h2>
            <Link to="/recommend" style={{ color: '#60a5fa', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600 }}>
              View All Scores
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {recommendations.map(s => (
              <SchemeCard key={s.id} scheme={s} />
            ))}
          </div>
        </div>

        {/* Right Column: Submitted Grievances & Status Timeline */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldAlert color="#34d399" size={22} /> Active Grievances & Status
            </h2>
            <Link to="/grievances" style={{ color: '#60a5fa', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600 }}>
              Submit New Ticket
            </Link>
          </div>

          {grievances.length === 0 ? (
            <div className="glass-card" style={{ padding: '32px', textAlign: 'center', color: '#94a3b8' }}>
              No grievances lodged yet. If you face any issues with scheme disbursements, register a complaint here.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {grievances.map(g => (
                <div key={g.id} className="glass-card" style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 800, color: '#60a5fa' }}>{g.id}</span>
                    <span className={`badge ${g.status === 'Resolved' ? 'badge-success' : g.status === 'Under Review' ? 'badge-warning' : 'badge-info'}`}>
                      {g.status}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fff', marginBottom: '6px' }}>
                    {g.subject}
                  </h3>

                  <p style={{ color: '#94a3b8', fontSize: '0.875rem', marginBottom: '12px' }}>
                    {g.description}
                  </p>

                  {g.officerResponse && (
                    <div className="glass-panel" style={{ padding: '10px 14px', marginBottom: '12px', borderLeft: '3px solid #34d399' }}>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#34d399' }}>Official Nodal Officer Response:</div>
                      <div style={{ fontSize: '0.85rem', color: '#f8fafc', marginTop: '2px' }}>{g.officerResponse}</div>
                      <div style={{ fontSize: '0.7rem', color: '#64748b', marginTop: '4px' }}>Updated by {g.officerUpdatedBy}</div>
                    </div>
                  )}

                  <div style={{ fontSize: '0.775rem', color: '#64748b', display: 'flex', justifyContent: 'space-between' }}>
                    <span>Submitted: {new Date(g.createdAt).toLocaleDateString()}</span>
                    <span>Category: {g.category}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CitizenDashboard;
