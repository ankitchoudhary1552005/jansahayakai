import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, BookOpen, ExternalLink, ArrowRight } from 'lucide-react';
import { schemeAPI } from '../services/api';
import SchemeCard from '../components/SchemeCard';

const SchemesExplorer = () => {
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';

  const [schemes, setSchemes] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [loading, setLoading] = useState(true);
  const [selectedSchemeModal, setSelectedSchemeModal] = useState(null);

  const categories = [
    'All',
    'Agriculture',
    'Education',
    'Healthcare',
    'Women & Child',
    'Housing',
    'Business & Entrepreneurship',
    'Skill Development',
    'Employment',
    'Social Security & Pension',
    'Labor & Unorganized Workers',
    'Renewable Energy & Housing',
    'Disability & Inclusion'
  ];

  useEffect(() => {
    schemeAPI.getAllSchemes({ category: selectedCategory, search: searchQuery })
      .then(res => {
        if (res.data.success) {
          setSchemes(res.data.schemes);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [selectedCategory, searchQuery]);

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '2.4rem', fontWeight: 800, color: '#fff', marginBottom: '8px' }}>
          Government Schemes Directory
        </h1>
        <p style={{ color: '#94a3b8', fontSize: '1.05rem' }}>
          Explore official central and state welfare initiatives, eligibility guidelines, and application links.
        </p>
      </div>

      {/* Search & Category Filter Bar */}
      <div className="glass-card" style={{ padding: '20px', marginBottom: '32px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', gap: '12px' }}>
          <div style={{ flex: 1, position: 'relative', display: 'flex', alignItems: 'center' }}>
            <Search size={20} color="#94a3b8" style={{ position: 'absolute', left: '14px' }} />
            <input
              type="text"
              className="form-input"
              style={{ paddingLeft: '44px' }}
              placeholder="Search by scheme title, benefits, or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Category Pills */}
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`btn ${selectedCategory === cat ? 'btn-primary' : 'btn-secondary'}`}
              style={{ fontSize: '0.85rem', padding: '6px 14px', whiteSpace: 'nowrap' }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Schemes Grid */}
      {loading ? (
        <div style={{ textAlign: 'center', color: '#94a3b8', padding: '60px' }}>Loading schemes...</div>
      ) : schemes.length === 0 ? (
        <div className="glass-card" style={{ padding: '40px', textAlign: 'center', color: '#94a3b8' }}>
          No schemes found matching your search criteria. Try adjusting filters or search query.
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' }}>
          {schemes.map(scheme => (
            <SchemeCard 
              key={scheme.id} 
              scheme={scheme} 
              onSelect={(s) => setSelectedSchemeModal(s)}
            />
          ))}
        </div>
      )}

      {/* Detailed Modal Dialog */}
      {selectedSchemeModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div className="glass-card" style={{ maxWidth: '640px', width: '100%', padding: '32px', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <span className="badge badge-info">{selectedSchemeModal.category}</span>
              <button onClick={() => setSelectedSchemeModal(null)} style={{ background: 'none', border: 'none', color: '#94a3b8', fontSize: '1.2rem', cursor: 'pointer' }}>✕</button>
            </div>

            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#fff', marginBottom: '12px' }}>
              {selectedSchemeModal.title}
            </h2>

            <p style={{ color: '#cbd5e1', fontSize: '0.95rem', marginBottom: '20px', lineHeight: '1.6' }}>
              {selectedSchemeModal.description}
            </p>

            <div className="glass-panel" style={{ padding: '14px', marginBottom: '20px', borderLeft: '4px solid #f97316' }}>
              <strong style={{ color: '#f97316', display: 'block', marginBottom: '4px' }}>Benefit Amount / Assistance:</strong>
              <div style={{ color: '#fff', fontWeight: 700, fontSize: '1.1rem' }}>{selectedSchemeModal.benefitAmount}</div>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <strong style={{ color: '#fff', display: 'block', marginBottom: '8px' }}>Eligibility Breakdown:</strong>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>{selectedSchemeModal.eligibilityExplanation}</p>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <strong style={{ color: '#fff', display: 'block', marginBottom: '8px' }}>Required Documents:</strong>
              <ul style={{ paddingLeft: '20px', color: '#cbd5e1', fontSize: '0.9rem' }}>
                {selectedSchemeModal.documentsRequired.map((doc, idx) => (
                  <li key={idx}>{doc}</li>
                ))}
              </ul>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <a href={selectedSchemeModal.officialLink} target="_blank" rel="noopener noreferrer" className="btn btn-accent" style={{ flex: 1 }}>
                Apply on Official Portal <ExternalLink size={16} />
              </a>
              <button onClick={() => setSelectedSchemeModal(null)} className="btn btn-secondary">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SchemesExplorer;
