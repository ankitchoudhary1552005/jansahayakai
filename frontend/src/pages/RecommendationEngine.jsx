import React, { useState } from 'react';
import { schemeAPI, janAadhaarAPI } from '../services/api';
import SchemeCard from '../components/SchemeCard';
import {
  User,
  Search,
  Loader2,
  CheckCircle2,
  AlertCircle,
  CreditCard,
  Sparkles,
  UserCheck
} from 'lucide-react';

const RecommendationEngine = () => {
  // ==============================
  // USER PROFILE STATE
  // ==============================
  const [profile, setProfile] = useState({
    janAadhaarNumber: '1048920144',
    age: '38',
    gender: 'Female',
    occupation: 'Farmer',
    incomeCategory: 'Low',
    socialCategory: 'OBC',
    state: 'Rajasthan',
    familySize: '4',
  });

  // ==============================
  // COMPONENT STATES
  // ==============================
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchingJanAadhaar, setFetchingJanAadhaar] = useState(false);
  const [janAadhaarSuccess, setJanAadhaarSuccess] = useState('');
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState('');

  // ==============================
  // HANDLE INPUT CHANGE
  // ==============================
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (error) setError('');
  };

  // ==============================
  // CALCULATE ELIGIBILITY API CALL
  // ==============================
  const runEligibilityScoring = async (updatedProfile) => {
    const p = updatedProfile || profile;
    setError('');
    setSearched(false);
    setRecommendations([]);

    if (!p.age || !p.gender || !p.occupation) {
      setError('Please specify Age, Gender, and Occupation.');
      return;
    }

    try {
      setLoading(true);
      const requestData = {
        janAadhaarNumber: p.janAadhaarNumber,
        age: Number(p.age),
        gender: p.gender,
        occupation: p.occupation,
        incomeCategory: p.incomeCategory || 'Low',
        socialCategory: p.socialCategory || 'General',
        state: p.state || 'Rajasthan',
        familyMembers: p.familySize ? Number(p.familySize) : 4,
      };

      const response = await schemeAPI.getRecommendations(requestData);

      if (response.data?.success) {
        setRecommendations(response.data.recommendations || []);
        setSearched(true);
      } else {
        setError(response.data?.message || 'Unable to calculate scheme eligibility.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to connect with backend REST server.');
    } finally {
      setLoading(false);
    }
  };

  // ==============================
  // FETCH JAN AADHAAR PROFILE
  // ==============================
  const handleFetchJanAadhaar = async (janId) => {
    const targetId = janId || profile.janAadhaarNumber;
    if (!targetId || targetId.trim() === '') {
      setError('Please enter a Jan Aadhaar Number.');
      return;
    }

    setError('');
    setFetchingJanAadhaar(true);
    setJanAadhaarSuccess('');

    try {
      const res = await janAadhaarAPI.lookup(targetId.trim());
      if (res.data.success && res.data.janAadhaarProfile) {
        const p = res.data.janAadhaarProfile;
        const newProfile = {
          janAadhaarNumber: targetId,
          age: String(p.age || 35),
          gender: p.gender || 'Female',
          occupation: p.occupation || 'Farmer',
          incomeCategory: p.incomeCategory || 'Low',
          socialCategory: p.socialCategory || 'OBC',
          state: p.state || 'Rajasthan',
          familySize: String(p.familyMembers || p.familyMembersCount || 4)
        };
        setProfile(newProfile);

        const familyName = p.familyHead || p.name || 'Citizen';
        setJanAadhaarSuccess(`Verified Jan Aadhaar Family Head: ${familyName} (${p.district || 'Jaipur'}, ${p.state || 'Rajasthan'}) - Family Profile Loaded`);

        // Automatically run eligibility scoring with fetched profile
        runEligibilityScoring(newProfile);
      }
    } catch (err) {
      setError('Could not verify Jan Aadhaar Number. Please check the number.');
    } finally {
      setFetchingJanAadhaar(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runEligibilityScoring();
  };

  const eligibleSchemes = recommendations.filter((s) => s.isEligible === true);
  const otherSchemes = recommendations.filter((s) => s.isEligible !== true);

  return (
    <div className="container" style={{ padding: '30px 20px' }}>
      {/* HEADER */}
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <div
          style={{
            width: '60px',
            height: '60px',
            margin: '0 auto 15px',
            borderRadius: '18px',
            background: 'linear-gradient(135deg, #f97316, #2563eb)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 6px 16px rgba(249,115,22,0.4)'
          }}
        >
          <Sparkles size={30} color="#fff" />
        </div>
        <h2 style={{ color: '#fff', marginBottom: '8px', fontSize: '2.2rem', fontWeight: 800 }}>
          AI Government Scheme Recommender
        </h2>
        <p style={{ color: '#94a3b8', fontSize: '1.05rem', maxWidth: '650px', margin: '0 auto' }}>
          Enter your Jan Aadhaar Number to fetch your family details, or enter your criteria manually to calculate AI scheme eligibility.
        </p>
      </div>

      {/* PROFILE FORM CARD */}
      <div className="glass-card" style={{ padding: '28px', marginBottom: '30px' }}>
        <h3 style={{ color: '#fff', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.2rem' }}>
          <User size={20} color="#60a5fa" /> Citizen Profile Details
        </h3>

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>

            {/* JAN AADHAAR NUMBER INPUT BOX WITH FETCH BUTTON */}
            <div className="form-group" style={{ gridColumn: 'span 2' }}>
              <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#60a5fa', fontWeight: 700 }}>
                <CreditCard size={18} color="#f97316" /> Jan Aadhaar Number / Family ID *
              </label>
              <div style={{ display: 'flex', gap: '10px' }}>
                <input
                  type="text"
                  name="janAadhaarNumber"
                  className="form-input"
                  placeholder="Enter 10-digit Jan Aadhaar ID (e.g. 1048920144)"
                  value={profile.janAadhaarNumber}
                  onChange={handleChange}
                  style={{ flex: 1, fontSize: '1rem', fontWeight: 700, letterSpacing: '0.5px' }}
                />
                <button
                  type="button"
                  onClick={() => handleFetchJanAadhaar()}
                  className="btn btn-accent"
                  style={{ whiteSpace: 'nowrap', padding: '10px 18px', display: 'flex', alignItems: 'center', gap: '6px' }}
                  disabled={fetchingJanAadhaar}
                >
                  {fetchingJanAadhaar ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Fetching Details...
                    </>
                  ) : (
                    <>
                      <Search size={16} /> Fetch Jan Aadhaar Details
                    </>
                  )}
                </button>
              </div>

              {/* QUICK SAMPLE CHIPS */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '10px', flexWrap: 'wrap', fontSize: '0.8rem', color: '#94a3b8' }}>
                <span>Sample Jan Aadhaar IDs:</span>
                {["1048920144", "9876543210", "8941029381"].map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    onClick={() => {
                      setProfile((prev) => ({ ...prev, janAadhaarNumber: sample }));
                      handleFetchJanAadhaar(sample);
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

              {janAadhaarSuccess && (
                <div className="glass-panel" style={{ color: '#34d399', borderColor: '#34d399', fontSize: '0.875rem', fontWeight: 600, marginTop: '10px', padding: '8px 12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={18} /> {janAadhaarSuccess}
                </div>
              )}
            </div>

            {/* AGE INPUT BOX */}
            <div className="form-group">
              <label className="form-label">Age (Years) *</label>
              <input
                type="number"
                name="age"
                className="form-input"
                placeholder="Enter your age"
                value={profile.age}
                onChange={handleChange}
                min="0"
                max="120"
                required
              />
            </div>

            {/* GENDER INPUT BOX */}
            <div className="form-group">
              <label className="form-label">Gender *</label>
              <select name="gender" className="form-select" value={profile.gender} onChange={handleChange} required>
                <option value="">Select Gender</option>
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* OCCUPATION INPUT BOX */}
            <div className="form-group">
              <label className="form-label">Occupation *</label>
              <select name="occupation" className="form-select" value={profile.occupation} onChange={handleChange} required>
                <option value="">Select Occupation</option>
                <option value="Farmer">Farmer / Agriculture Worker</option>
                <option value="Student">Student</option>
                <option value="Street Vendor">Street Vendor / Trader</option>
                <option value="Self-Employed">Self-Employed / Business</option>
                <option value="Worker">Unskilled Worker / Laborer</option>
                <option value="Unemployed">Unemployed / Job Seeker</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* INCOME CATEGORY */}
            <div className="form-group">
              <label className="form-label">Income Category</label>
              <select name="incomeCategory" className="form-select" value={profile.incomeCategory} onChange={handleChange}>
                <option value="Low">Low (&lt; ₹2.5 Lakhs / EWS / BPL)</option>
                <option value="Medium">Medium (₹2.5L - ₹8 Lakhs)</option>
                <option value="High">High (&gt; ₹8 Lakhs)</option>
              </select>
            </div>

            {/* SOCIAL CATEGORY */}
            <div className="form-group">
              <label className="form-label">Social Category / Caste</label>
              <select name="socialCategory" className="form-select" value={profile.socialCategory} onChange={handleChange}>
                <option value="General">General</option>
                <option value="OBC">OBC</option>
                <option value="SC">SC</option>
                <option value="ST">ST</option>
                <option value="EWS">EWS</option>
                <option value="Minority">Minority</option>
              </select>
            </div>

            {/* STATE */}
            <div className="form-group">
              <label className="form-label">State</label>
              <select name="state" className="form-select" value={profile.state} onChange={handleChange}>
                <option value="Rajasthan">Rajasthan</option>
                <option value="Uttar Pradesh">Uttar Pradesh</option>
                <option value="Bihar">Bihar</option>
                <option value="Madhya Pradesh">Madhya Pradesh</option>
                <option value="All">All India</option>
              </select>
            </div>

            {/* FAMILY SIZE */}
            <div className="form-group">
              <label className="form-label">Family Size</label>
              <input
                type="number"
                name="familySize"
                className="form-input"
                placeholder="e.g. 4"
                value={profile.familySize}
                onChange={handleChange}
                min="1"
              />
            </div>
          </div>

          {error && (
            <div className="glass-panel" style={{ marginTop: '20px', padding: '12px 15px', color: '#f87171', borderColor: '#f87171', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '20px', padding: '13px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '1.05rem' }}
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" /> Calculating AI Scheme Match Scores...
              </>
            ) : (
              <>
                <Search size={18} /> Check My Scheme Eligibility
              </>
            )}
          </button>
        </form>
      </div>

      {/* RESULTS */}
      {searched && (
        <div>
          {/* ELIGIBLE SCHEMES */}
          <div style={{ marginBottom: '30px' }}>
            <h3 style={{ color: '#fff', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.4rem', fontWeight: 800 }}>
              <CheckCircle2 size={24} color="#34d399" /> Eligible Government Schemes ({eligibleSchemes.length})
            </h3>

            {eligibleSchemes.length > 0 ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
                {eligibleSchemes.map((scheme) => (
                  <SchemeCard key={scheme.id} scheme={scheme} />
                ))}
              </div>
            ) : (
              <div className="glass-card" style={{ padding: '25px', textAlign: 'center', color: '#94a3b8' }}>
                No eligible schemes found for the entered profile criteria.
              </div>
            )}
          </div>

          {/* OTHER SCHEMES */}
          {otherSchemes.length > 0 && (
            <div>
              <h3 style={{ color: '#fff', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.2rem', fontWeight: 700 }}>
                <AlertCircle size={20} color="#fbbf24" /> Other Evaluated Schemes ({otherSchemes.length})
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
                {otherSchemes.map((scheme) => (
                  <SchemeCard key={scheme.id} scheme={scheme} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default RecommendationEngine;