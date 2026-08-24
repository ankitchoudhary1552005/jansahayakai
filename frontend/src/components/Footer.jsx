import React from 'react';
import { Sparkles, Shield, Heart, HelpCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="glass-card" style={{ marginTop: '80px', borderRadius: 0, borderBottom: 'none', borderLeft: 'none', borderRight: 'none', padding: '40px 20px 20px' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '32px', marginBottom: '32px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <Sparkles color="#f97316" size={24} />
              <span style={{ fontSize: '1.25rem', fontWeight: 800 }}>Jan Sahayak AI</span>
            </div>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: '1.6' }}>
              Empowering Indian citizens with AI-driven government scheme recommendations, seamless grievance redressal, and multi-lingual guidance.
            </p>
          </div>
          <div>
            <h4 style={{ color: '#ffffff', marginBottom: '12px', fontSize: '1rem' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9rem', color: '#94a3b8' }}>
              <li><a href="/recommend" style={{ color: 'inherit', textDecoration: 'none' }}>AI Scheme Matcher</a></li>
              <li><a href="/schemes" style={{ color: 'inherit', textDecoration: 'none' }}>Explore All Schemes</a></li>
              <li><a href="/grievances" style={{ color: 'inherit', textDecoration: 'none' }}>Grievance Portal</a></li>
              <li><a href="/login" style={{ color: 'inherit', textDecoration: 'none' }}>Citizen Login</a></li>
            </ul>
          </div>
          <div>
            <h4 style={{ color: '#ffffff', marginBottom: '12px', fontSize: '1rem' }}>Government Categories</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9rem', color: '#94a3b8' }}>
              <li>Agriculture & Farmers Welfare</li>
              <li>Post-Matric Scholarships & Education</li>
              <li>Ayushman Bharat Healthcare</li>
              <li>Women & Child Empowerment</li>
              <li>PMMY Business & Micro Loans</li>
            </ul>
          </div>
          <div>
            <h4 style={{ color: '#ffffff', marginBottom: '12px', fontSize: '1rem' }}>Security & Support</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.875rem', color: '#94a3b8' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Shield size={16} color="#10b981" /> 256-bit Encrypted JWT Auth
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <HelpCircle size={16} color="#60a5fa" /> 24/7 AI Chatbot Assistant
              </div>
            </div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '20px', textAlign: 'center', fontSize: '0.85rem', color: '#64748b' }}>
          © 2026 Jan Sahayak AI Platform. Designed for Intelligent Citizen Welfare & Scheme Redressal.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
