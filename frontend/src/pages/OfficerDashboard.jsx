import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Award, ShieldAlert, CheckCircle, Clock, Filter, MessageSquare } from 'lucide-react';
import { grievanceAPI } from '../services/api';

const OfficerDashboard = () => {
  const { user } = useAuth();
  const [grievances, setGrievances] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [responseNotes, setResponseNotes] = useState({});

  useEffect(() => {
    fetchGrievances();
  }, [selectedStatus]);

  const fetchGrievances = async () => {
    setLoading(true);
    try {
      const params = selectedStatus !== 'All' ? { status: selectedStatus } : {};
      const res = await grievanceAPI.getGrievances(params);
      if (res.data.success) {
        setGrievances(res.data.grievances);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (ticketId, newStatus) => {
    setUpdatingId(ticketId);
    const note = responseNotes[ticketId] || `Official status updated to ${newStatus}`;

    try {
      const res = await grievanceAPI.updateStatus(ticketId, { status: newStatus, responseNote: note });
      if (res.data.success) {
        fetchGrievances();
      }
    } catch (err) {
      alert("Failed to update status. Please try again.");
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      {/* Officer Header */}
      <div className="glass-card" style={{ padding: '32px', marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div className="badge badge-info" style={{ marginBottom: '10px' }}>
            <Award size={14} /> Government Nodal Officer Portal
          </div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#fff' }}>
            Public Grievance Redressal Desk
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '0.95rem' }}>
            Assigned District: <strong style={{ color: '#38bdf8' }}>{user?.district || 'Lucknow'}</strong> | Officer: <strong style={{ color: '#fff' }}>{user?.fullName || 'Rajesh Kumar'}</strong>
          </p>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          {['All', 'Submitted', 'Under Review', 'Resolved'].map(st => (
            <button
              key={st}
              onClick={() => setSelectedStatus(st)}
              className={`btn ${selectedStatus === st ? 'btn-primary' : 'btn-secondary'}`}
              style={{ fontSize: '0.85rem' }}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Grievances List */}
      {loading ? (
        <div style={{ textAlign: 'center', color: '#94a3b8', padding: '60px' }}>Fetching assigned grievances...</div>
      ) : grievances.length === 0 ? (
        <div className="glass-card" style={{ padding: '40px', textAlign: 'center', color: '#94a3b8' }}>
          No grievances found for status: {selectedStatus}.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {grievances.map(g => (
            <div key={g.id} className="glass-card" style={{ padding: '28px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div>
                  <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#60a5fa', marginRight: '12px' }}>Ticket #{g.id}</span>
                  <span className="badge badge-purple">{g.category}</span>
                </div>
                <span className={`badge ${g.status === 'Resolved' ? 'badge-success' : g.status === 'Under Review' ? 'badge-warning' : 'badge-info'}`}>
                  {g.status}
                </span>
              </div>

              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>
                {g.subject}
              </h2>

              <p style={{ color: '#cbd5e1', fontSize: '0.95rem', marginBottom: '16px', lineHeight: '1.5' }}>
                {g.description}
              </p>

              <div style={{ background: 'rgba(15,23,42,0.6)', padding: '12px 16px', borderRadius: '8px', marginBottom: '16px', fontSize: '0.875rem', color: '#94a3b8', display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
                <span>Citizen Name: <strong style={{ color: '#fff' }}>{g.citizenName}</strong></span>
                <span>Contact: <strong style={{ color: '#fff' }}>{g.citizenPhone}</strong></span>
                <span>Location: <strong style={{ color: '#fff' }}>{g.district}, {g.state}</strong></span>
              </div>

              {/* Response Action Box */}
              <div className="glass-panel" style={{ padding: '16px' }}>
                <label className="form-label" style={{ marginBottom: '6px' }}>Official Resolution Note / Nodal Officer Comment:</label>
                <textarea
                  className="form-textarea"
                  rows="2"
                  placeholder="Enter official response to citizen..."
                  value={responseNotes[g.id] !== undefined ? responseNotes[g.id] : g.officerResponse || ''}
                  onChange={(e) => setResponseNotes({ ...responseNotes, [g.id]: e.target.value })}
                  style={{ marginBottom: '12px', fontSize: '0.875rem' }}
                />

                <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                  {g.status !== 'Under Review' && (
                    <button
                      onClick={() => handleUpdateStatus(g.id, 'Under Review')}
                      className="btn btn-secondary"
                      style={{ fontSize: '0.85rem' }}
                      disabled={updatingId === g.id}
                    >
                      Mark 'Under Review'
                    </button>
                  )}
                  {g.status !== 'Resolved' && (
                    <button
                      onClick={() => handleUpdateStatus(g.id, 'Resolved')}
                      className="btn btn-accent"
                      style={{ fontSize: '0.85rem' }}
                      disabled={updatingId === g.id}
                    >
                      Mark 'Resolved' & Reply
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OfficerDashboard;
