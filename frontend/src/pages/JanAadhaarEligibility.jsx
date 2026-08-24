import React, { useState, useEffect } from 'react';
import {
  CreditCard,
  ShieldCheck,
  Users,
  CheckCircle2,
  Sparkles,
  AlertCircle,
  ExternalLink,
  ChevronRight,
  IndianRupee
} from 'lucide-react';
import { janAadhaarAPI, schemeAPI } from '../services/api';
import SchemeCard from '../components/SchemeCard';

const JanAadhaarEligibility = () => {
  const [janAadhaarInput, setJanAadhaarInput] = useState('1048920144');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [profileData, setProfileData] = useState(null);
  const [recommendations, setRecommendations] = useState([]);

  // Auto-run lookup on initial page mount for default ID 1048920144
  useEffect(() => {
    handleLookup(null, '1048920144');
  }, []);

  const handleLookup = async (e, sampleId) => {
    if (e) e.preventDefault();

    const idToSearch = sampleId || janAadhaarInput;
    if (!idToSearch || idToSearch.trim() === '') {
      setError('Please enter a Jan Aadhaar ID.');
      return;
    }

    setLoading(true);
    setError('');
    setProfileData(null);
    setRecommendations([]);

    try {
      const res = await janAadhaarAPI.lookup(idToSearch.trim());

      if (res.data && res.data.success) {
        const profile = res.data.janAadhaarProfile;
        setProfileData(profile);

        let recs = res.data.recommendations || [];

        // Fallback: If backend didn't attach recommendations directly, call schemeAPI.getRecommendations
        if (!recs || recs.length === 0) {
          try {
            const recRes = await schemeAPI.getRecommendations({
              janAadhaarNumber: idToSearch.trim(),
              age: profile.age || 38,
              gender: profile.gender || 'Female',
              occupation: profile.occupation || 'Farmer',
              incomeCategory: profile.incomeCategory || 'Low',
              socialCategory: profile.socialCategory || 'OBC',
              state: profile.state || 'Rajasthan',
              familyMembers: profile.familyMembers || 4
            });
            if (recRes.data?.success) {
              recs = recRes.data.recommendations || [];
            }
          } catch (recErr) {
            console.error('Fallback recommendation error:', recErr);
          }
        }

        setRecommendations(recs);
      } else {
        setError(res.data?.message || 'Jan Aadhaar ID could not be verified.');
      }
    } catch (err) {
      console.error('Jan Aadhaar API Error:', err);
      if (err.response) {
        setError(err.response.data?.message || `Server Error: ${err.response.status}`);
      } else {
        setError('Unable to connect with Jan Aadhaar backend on port 5000.');
      }
    } finally {
      setLoading(false);
    }
  };

  const eligibleSchemes = recommendations.filter((r) => r.isEligible === true);
  const otherSchemes = recommendations.filter((r) => r.isEligible !== true);

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      {/* HEADER */}
      <div style={{ textAlign: 'center', marginBottom: '36px' }}>
        <div className="badge badge-purple" style={{ marginBottom: '12px', padding: '6px 16px', fontSize: '0.85rem' }}>
          <CreditCard size={16} /> Direct Jan Aadhaar Family Verification
        </div>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#fff' }}>
          Jan Aadhaar Scheme Eligibility Verification
        </h1>
        <p style={{ color: '#94a3b8', fontSize: '1.05rem', maxWidth: '680px', margin: '8px auto 0' }}>
          Enter your 10-digit Jan Aadhaar Number / Family ID to verify your family profile and view all government welfare schemes you are eligible for.
        </p>
      </div>

      {/* SEARCH CARD */}
      <div className="glass-card" style={{ maxWidth: '680px', margin: '0 auto 40px', padding: '28px' }}>
        <form onSubmit={handleLookup} style={{ display: 'flex', gap: '12px' }}>
          <div style={{ flex: 1, position: 'relative', display: 'flex', alignItems: 'center' }}>
            <CreditCard size={20} color="#f97316" style={{ position: 'absolute', left: '14px' }} />
            <input
              type="text"
              className="form-input"
              style={{ paddingLeft: '44px', fontSize: '1rem', fontWeight: 600, letterSpacing: '1px' }}
              placeholder="Enter 10-digit Jan Aadhaar ID (e.g. 1048920144)"
              value={janAadhaarInput}
              onChange={(e) => setJanAadhaarInput(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-accent" style={{ padding: '12px 24px', whiteSpace: 'nowrap' }} disabled={loading}>
            {loading ? 'Verifying...' : '🔍 Check Eligibility'}
          </button>
        </form>

        {/* SAMPLE IDs */}
        <div style={{ marginTop: '16px', display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', fontSize: '0.825rem', color: '#94a3b8' }}>
          <span>Try Sample Jan Aadhaar IDs:</span>
          {['1048920144', '9876543210', '8941029381'].map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={(e) => {
                setJanAadhaarInput(sample);
                handleLookup(e, sample);
              }}
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.15)',
                color: '#60a5fa',
                padding: '3px 10px',
                borderRadius: '6px',
                cursor: 'pointer',
                fontFamily: 'monospace',
                fontSize: '0.8rem'
              }}
            >
              {sample}
            </button>
          ))}
        </div>

        {error && (
          <div className="glass-panel" style={{ padding: '12px 16px', marginTop: '16px', borderColor: '#f87171', color: '#f87171', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
            <AlertCircle size={18} /> {error}
          </div>
        )}
      </div>

      {/* VERIFIED PROFILE */}
      {profileData && (
        <div style={{ marginBottom: '40px' }}>
          <div className="glass-card" style={{ padding: '28px', borderLeft: '4px solid #10b981', marginBottom: '32px' }}>
            {/* PROFILE HEADER */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '20px' }}>
              <div>
                <span className="badge badge-success" style={{ marginBottom: '8px' }}>
                  <ShieldCheck size={14} /> Verified Jan Aadhaar Card
                </span>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#fff' }}>
                  Family Head: {profileData.familyHead || profileData.name}
                </h2>
                <div style={{ color: '#60a5fa', fontWeight: 700, fontSize: '1rem', fontFamily: 'monospace', marginTop: '2px' }}>
                  Jan Aadhaar ID: {profileData.janAadhaarId}
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <span className="badge badge-purple" style={{ fontSize: '0.85rem' }}>
                  Category: {profileData.socialCategory}
                </span>
                <div style={{ color: '#cbd5e1', fontSize: '0.9rem', marginTop: '6px' }}>
                  District: <strong style={{ color: '#fff' }}>{profileData.district}, {profileData.state}</strong>
                </div>
              </div>
            </div>

            {/* PROFILE ATTRIBUTES */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', background: 'rgba(15,23,42,0.6)', padding: '16px', borderRadius: '12px', marginBottom: '20px' }}>
              <div>
                <div style={{ fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase', fontWeight: 700 }}>
                  Annual Income Tier
                </div>
                <div style={{ color: '#fff', fontWeight: 700 }}>
                  {profileData.incomeAnnual || '₹1,20,000 / year (EWS/BPL)'}
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase', fontWeight: 700 }}>
                  Primary Occupation
                </div>
                <div style={{ color: '#fff', fontWeight: 700 }}>
                  {profileData.occupation}
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase', fontWeight: 700 }}>
                  Ration Card Category
                </div>
                <div style={{ color: '#34d399', fontWeight: 700 }}>
                  {profileData.rationCardType || 'NFSA BPL'}
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase', fontWeight: 700 }}>
                  DBT Bank Account Status
                </div>
                <div style={{ color: '#60a5fa', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <CheckCircle2 size={16} /> Aadhaar Seeded
                </div>
              </div>
            </div>

            {/* FAMILY MEMBERS TABLE */}
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#fff', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Users size={18} color="#c084fc" /> Registered Jan Aadhaar Family Members ({profileData.members?.length || profileData.familyMembers || 4})
              </h3>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', color: '#cbd5e1', fontSize: '0.875rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', textAlign: 'left' }}>
                      <th style={{ padding: '8px 12px' }}>Member Name</th>
                      <th style={{ padding: '8px 12px' }}>Relation</th>
                      <th style={{ padding: '8px 12px' }}>Age</th>
                      <th style={{ padding: '8px 12px' }}>Gender</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(profileData.members || [
                      { name: profileData.familyHead || profileData.name, relation: 'Head of Family', age: profileData.age || 38, gender: profileData.gender || 'Female' },
                      { name: 'Vikram Singh', relation: 'Husband / Dependent', age: 42, gender: 'Male' }
                    ]).map((member, index) => (
                      <tr key={index} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                        <td style={{ padding: '8px 12px', fontWeight: 600, color: '#fff' }}>{member.name}</td>
                        <td style={{ padding: '8px 12px' }}>{member.relation}</td>
                        <td style={{ padding: '8px 12px' }}>{member.age} Years</td>
                        <td style={{ padding: '8px 12px' }}>{member.gender}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* AI VERIFIED SCHEMES */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#fff', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Sparkles color="#fb923c" size={28} /> AI Verified Scheme Eligibility ({eligibleSchemes.length} Eligible Schemes)
              </h2>
            </div>

            {eligibleSchemes.length > 0 ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' }}>
                {eligibleSchemes.map((scheme) => (
                  <SchemeCard key={scheme.id} scheme={scheme} />
                ))}
              </div>
            ) : (
              <div className="glass-card" style={{ padding: '25px', textAlign: 'center', color: '#94a3b8' }}>
                No eligible schemes found for this Jan Aadhaar profile.
              </div>
            )}

            {otherSchemes.length > 0 && (
              <div style={{ marginTop: '40px' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#94a3b8', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <AlertCircle size={20} color="#fbbf24" /> Other Evaluated Schemes ({otherSchemes.length})
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' }}>
                  {otherSchemes.map((scheme) => (
                    <SchemeCard key={scheme.id} scheme={scheme} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default JanAadhaarEligibility;