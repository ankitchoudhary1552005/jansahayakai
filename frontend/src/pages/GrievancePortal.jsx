import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { ShieldAlert, FileText, Search, CheckCircle2, Clock, AlertCircle, ArrowRight, UserCheck } from 'lucide-react';
import { grievanceAPI } from '../services/api';

const GrievancePortal = () => {
  const { user } = useAuth();

  const [form, setForm] = useState({
    category: 'Scholarship & Education',
    schemeName: 'National Scholarship Portal',
    subject: '',
    description: '',
    district: 'Lucknow',
    state: 'Uttar Pradesh'
  });

  const [ticketSearch, setTicketSearch] = useState('');
  const [searchedTicket, setSearchedTicket] = useState(null);
  const [searchError, setSearchError] = useState('');

  const [myGrievances, setMyGrievances] = useState([]);
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    if (user) {
      fetchMyGrievances();
    }
  }, [user]);

  const fetchMyGrievances = async () => {
    try {
      const res = await grievanceAPI.getGrievances();
      if (res.data.success) {
        setMyGrievances(res.data.grievances);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      alert("Please login first to submit a grievance.");
      return;
    }
    setLoading(true);
    setSuccessMsg('');

    try {
      const res = await grievanceAPI.submitGrievance(form);
      if (res.data.success) {
        setSuccessMsg(`Grievance registered successfully! Ticket ID: ${res.data.ticketId}`);
        setForm({ ...form, subject: '', description: '' });
        fetchMyGrievances();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchTicket = async (e) => {
    e.preventDefault();
    if (!ticketSearch.trim()) return;
    setSearchError('');
    setSearchedTicket(null);

    try {
      const res = await grievanceAPI.getGrievanceById(ticketSearch.trim());
      if (res.data.success) {
        setSearchedTicket(res.data.grievance);
      }
    } catch (err) {
      setSearchError("Grievance ticket not found. Please verify Ticket ID format (e.g. GRV-2026-8941).");
    }
  };

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <div className="badge badge-warning" style={{ marginBottom: '12px', padding: '6px 16px' }}>
          <ShieldAlert size={16} /> Module 5: Grievance Redressal & Tracking
        </div>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#fff' }}>
          Public Grievance Registration & Monitoring
        </h1>
        <p style={{ color: '#94a3b8', fontSize: '1.05rem', maxWidth: '640px', margin: '8px auto 0' }}>
          Lodge complaints regarding delayed scheme benefits, e-KYC issues, or treasury disbursals. Track ticket status in real-time.
        </p>
      </div>

      {/* Ticket Lookup Bar */}
      <div className="glass-card" style={{ padding: '24px', marginBottom: '40px', maxWidth: '680px', margin: '0 auto 45px' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Search size={18} color="#60a5fa" /> Track Existing Grievance Ticket
        </h3>
        <form onSubmit={handleSearchTicket} style={{ display: 'flex', gap: '10px' }}>
          <input
            type="text"
            className="form-input"
            placeholder="Enter Ticket ID (e.g. GRV-2026-8941)"
            value={ticketSearch}
            onChange={(e) => setTicketSearch(e.target.value)}
            required
          />
          <button type="submit" className="btn btn-primary" style={{ whiteSpace: 'nowrap' }}>
            Track Ticket
          </button>
        </form>

        {searchError && (
          <div style={{ color: '#f87171', fontSize: '0.875rem', marginTop: '10px' }}>{searchError}</div>
        )}

        {searchedTicket && (
          <div className="glass-panel" style={{ padding: '20px', marginTop: '20px', borderLeft: '4px solid #3b82f6' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
              <strong style={{ color: '#60a5fa' }}>Ticket #{searchedTicket.id}</strong>
              <span className={`badge ${searchedTicket.status === 'Resolved' ? 'badge-success' : 'badge-warning'}`}>
                {searchedTicket.status}
              </span>
            </div>
            <div style={{ color: '#fff', fontWeight: 700, marginBottom: '6px' }}>{searchedTicket.subject}</div>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '12px' }}>{searchedTicket.description}</p>
            {searchedTicket.officerResponse && (
              <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '10px', borderRadius: '8px', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
                <span style={{ color: '#34d399', fontWeight: 700, fontSize: '0.85rem' }}>Officer Note:</span>
                <div style={{ color: '#f8fafc', fontSize: '0.875rem' }}>{searchedTicket.officerResponse}</div>
              </div>
            )}
          </div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '36px' }}>
        {/* Form to submit complaint */}
        <div className="glass-card" style={{ padding: '32px' }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fff', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FileText size={20} color="#f97316" /> Submit New Grievance
          </h2>

          {successMsg && (
            <div className="glass-panel" style={{ padding: '12px 16px', marginBottom: '20px', borderColor: '#34d399', color: '#34d399', fontSize: '0.9rem' }}>
              <CheckCircle2 size={18} inline /> {successMsg}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Grievance Category</label>
              <select className="form-select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                <option value="Scholarship & Education">Scholarship & Educational Aid</option>
                <option value="Agriculture Support">Agriculture & PM-KISAN</option>
                <option value="Healthcare & Ayushman">Healthcare & Ayushman Bharat</option>
                <option value="Housing & Urban">PMAY Housing Subsidy</option>
                <option value="Mudra & Micro Loans">Mudra & Bank Loans</option>
                <option value="General Public Service">General Public Service</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Related Scheme Name</label>
              <input type="text" className="form-input" placeholder="e.g. National Scholarship Portal" value={form.schemeName} onChange={(e) => setForm({ ...form, schemeName: e.target.value })} required />
            </div>

            <div className="form-group">
              <label className="form-label">Subject / Title</label>
              <input type="text" className="form-input" placeholder="Brief summary of issue" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required />
            </div>

            <div className="form-group">
              <label className="form-label">Detailed Description of Complaint</label>
              <textarea className="form-textarea" rows="4" placeholder="Mention dates, application reference IDs, bank branch details if applicable..." value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div className="form-group">
                <label className="form-label">District</label>
                <input type="text" className="form-input" value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">State</label>
                <input type="text" className="form-input" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} />
              </div>
            </div>

            <button type="submit" className="btn btn-accent" style={{ width: '100%', padding: '12px', marginTop: '12px' }} disabled={loading}>
              {loading ? 'Submitting Ticket...' : 'Register Grievance Ticket'}
            </button>
          </form>
        </div>

        {/* Timeline & Registered Tickets list */}
        <div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fff', marginBottom: '20px' }}>
            Your Grievance Complaints ({myGrievances.length})
          </h2>

          {myGrievances.length === 0 ? (
            <div className="glass-card" style={{ padding: '32px', textAlign: 'center', color: '#94a3b8' }}>
              You have not submitted any complaints yet. Use the form on the left to register a grievance.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {myGrievances.map(g => (
                <div key={g.id} className="glass-card" style={{ padding: '24px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <span style={{ fontSize: '0.9rem', fontWeight: 800, color: '#60a5fa' }}>{g.id}</span>
                    <span className={`badge ${g.status === 'Resolved' ? 'badge-success' : g.status === 'Under Review' ? 'badge-warning' : 'badge-info'}`}>
                      {g.status}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>
                    {g.subject}
                  </h3>

                  <p style={{ color: '#cbd5e1', fontSize: '0.9rem', marginBottom: '16px' }}>
                    {g.description}
                  </p>

                  {/* Status Timeline */}
                  <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '12px', marginTop: '12px' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '8px' }}>Progress Timeline:</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {g.timeline?.map((step, idx) => (
                        <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.825rem', color: '#cbd5e1' }}>
                          <Clock size={14} color="#60a5fa" />
                          <span style={{ fontWeight: 600, color: '#fff' }}>[{step.status}]</span>
                          <span>{step.note}</span>
                        </div>
                      ))}
                    </div>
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

export default GrievancePortal;
