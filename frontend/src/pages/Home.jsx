import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ShieldCheck, Search, Users, FileCheck2, Headphones, ArrowRight, Award, ChevronRight, CheckCircle2 } from 'lucide-react';
import { schemeAPI, analyticsAPI } from '../services/api';
import SchemeCard from '../components/SchemeCard';

const Home = () => {
  const [schemes, setSchemes] = useState([]);
  const [stats, setStats] = useState({ totalUsers: 12450, totalGrievances: 8420, resolvedGrievances: 7150, resolutionRate: '84.9%' });
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    schemeAPI.getAllSchemes()
      .then(res => {
        if (res.data.success) {
          setSchemes(res.data.schemes.slice(0, 3));
        }
      })
      .catch(console.error);

    analyticsAPI.getStats()
      .then(res => {
        if (res.data.success) {
          setStats(res.data.summary);
        }
      })
      .catch(console.error);
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section style={{ padding: '80px 0 60px', textAlign: 'center', position: 'relative' }}>
        <div className="container">
          <div className="badge badge-purple" style={{ marginBottom: '20px', padding: '6px 16px', fontSize: '0.85rem' }}>
            <Sparkles size={16} /> AI-Powered Government Welfare & Grievance Platform
          </div>

          <h1 style={{ fontSize: '3.2rem', fontWeight: 800, lineHeight: '1.25', marginBottom: '24px', letterSpacing: '-1px' }}>
            Empowering Every Citizen with <br />
            <span className="gradient-text">Intelligent Government Schemes & Services</span>
          </h1>

          <p style={{ color: '#94a3b8', fontSize: '1.2rem', maxWidth: '780px', margin: '0 auto 36px', lineHeight: '1.6' }}>
            Discover eligible welfare schemes with high-precision AI matching, get 24/7 multi-lingual chatbot guidance, and register grievances with real-time official tracking.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap', marginBottom: '48px' }}>
            <Link to="/janaadhaar" className="btn btn-primary" style={{ padding: '14px 28px', fontSize: '1.05rem' }}>
              💳 Jan Aadhaar Scheme Eligibility
            </Link>
            <Link to="/recommend" className="btn btn-accent" style={{ padding: '14px 28px', fontSize: '1.05rem' }}>
              <Sparkles size={20} /> AI Scheme Recommender
            </Link>
            <Link to="/grievances" className="btn btn-secondary" style={{ padding: '14px 28px', fontSize: '1.05rem' }}>
              <FileCheck2 size={20} /> Register Grievance
            </Link>
          </div>

          {/* Quick Search Box */}
          <div className="glass-card" style={{ maxWidth: '680px', margin: '0 auto', padding: '10px 14px', display: 'flex', gap: '10px', alignItems: 'center' }}>
            <Search color="#94a3b8" size={22} />
            <input
              type="text"
              placeholder="Search schemes e.g. PM Kisan, Post-Matric Scholarship, Ayushman Bharat..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ flex: 1, background: 'transparent', border: 'none', color: '#fff', fontSize: '1rem', outline: 'none' }}
            />
            <Link to={`/schemes?search=${encodeURIComponent(searchQuery)}`} className="btn btn-primary">
              Search
            </Link>
          </div>
        </div>
      </section>

      {/* Live Impact Statistics Counters */}
      <section style={{ padding: '40px 0' }}>
        <div className="container">
          <div className="glass-card" style={{ padding: '32px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', textAlign: 'center' }}>
            <div>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#60a5fa' }}>{stats.totalUsers?.toLocaleString()}</div>
              <div style={{ color: '#94a3b8', fontSize: '0.9rem', fontWeight: 600 }}>Registered Citizens</div>
            </div>
            <div>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#fb923c' }}>{stats.totalGrievances?.toLocaleString()}</div>
              <div style={{ color: '#94a3b8', fontSize: '0.9rem', fontWeight: 600 }}>Grievances Submitted</div>
            </div>
            <div>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#34d399' }}>{stats.resolvedGrievances?.toLocaleString()}</div>
              <div style={{ color: '#94a3b8', fontSize: '0.9rem', fontWeight: 600 }}>Resolved Complaints</div>
            </div>
            <div>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#c084fc' }}>{stats.resolutionRate}</div>
              <div style={{ color: '#94a3b8', fontSize: '0.9rem', fontWeight: 600 }}>Redressal Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Modules Overview */}
      <section style={{ padding: '60px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#fff', marginBottom: '12px' }}>
              Designed for Seamless Citizen Engagement
            </h2>
            <p style={{ color: '#94a3b8', fontSize: '1.05rem' }}>
              Four core pillars connecting citizens with government welfare benefits effortlessly.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
            <div className="glass-card" style={{ padding: '28px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(249, 115, 22, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                <Sparkles size={24} color="#f97316" />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff', marginBottom: '10px' }}>AI Scheme Recommender</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.925rem', lineHeight: '1.6' }}>
                Matches your age, occupation, gender, and income category against government databases to recommend eligible schemes with percentage match scores.
              </p>
            </div>

            <div className="glass-card" style={{ padding: '28px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(37, 99, 235, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                <Headphones size={24} color="#60a5fa" />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff', marginBottom: '10px' }}>24/7 AI Service Chatbot</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.925rem', lineHeight: '1.6' }}>
                Get instant answers to your scheme questions in multiple Indian languages (Hindi, English, Bengali, Marathi, etc.) with text and voice support.
              </p>
            </div>

            <div className="glass-card" style={{ padding: '28px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                <FileCheck2 size={24} color="#34d399" />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff', marginBottom: '10px' }}>Grievance Redressal Portal</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.925rem', lineHeight: '1.6' }}>
                Lodge complaints directly to assigned nodal government officers, receive real-time ticket tracking, and get official resolution notes.
              </p>
            </div>

            <div className="glass-card" style={{ padding: '28px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(139, 92, 246, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                <Award size={24} color="#c084fc" />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff', marginBottom: '10px' }}>Admin Analytics Dashboard</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.925rem', lineHeight: '1.6' }}>
                Enables government administrators to monitor district-wise service usage, grievance clearance trends, and scheme recommendation metrics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Government Schemes */}
      <section style={{ padding: '40px 0 60px' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px' }}>
            <div>
              <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#fff', marginBottom: '6px' }}>
                Featured National Schemes
              </h2>
              <p style={{ color: '#94a3b8', fontSize: '0.95rem' }}>
                Key government welfare programs available for citizens across India.
              </p>
            </div>
            <Link to="/schemes" className="btn btn-secondary">
              View All 25+ Schemes <ChevronRight size={18} />
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
            {schemes.map(s => (
              <SchemeCard key={s.id} scheme={s} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
