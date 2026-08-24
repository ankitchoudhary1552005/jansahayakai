import React from 'react';
import {
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

const SchemeCard = ({ scheme, onSelect }) => {

  const matchScore = scheme.matchScore ?? 0;
  const isEligible = scheme.isEligible;

  // Eligibility status
  const eligible = isEligible === true;

  return (
    <div
      className="glass-card"
      style={{
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden'
      }}
    >

      {/* Top Banner */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          background: eligible
            ? 'linear-gradient(90deg, #10b981, #3b82f6)'
            : 'linear-gradient(90deg, #f59e0b, #ef4444)'
        }}
      />

      <div>

        {/* Category + Match Score */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '12px',
            marginBottom: '12px',
            flexWrap: 'wrap'
          }}
        >

          <span className="badge badge-info">
            {scheme.category}
          </span>

          {/* AI Match */}
          <div
            style={{
              background: eligible
                ? 'rgba(16, 185, 129, 0.15)'
                : 'rgba(245, 158, 11, 0.15)',
              border: `1px solid ${
                eligible ? '#10b981' : '#f59e0b'
              }`,
              borderRadius: '20px',
              padding: '4px 12px',
              fontSize: '0.85rem',
              fontWeight: 800,
              color: eligible ? '#34d399' : '#fbbf24',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            <ShieldCheck size={16} />

            {matchScore}% AI Match
          </div>

        </div>


        {/* ELIGIBILITY STATUS */}
        {isEligible !== undefined && (
          <div
            style={{
              marginBottom: '16px',
              padding: '10px 14px',
              borderRadius: '10px',
              background: eligible
                ? 'rgba(16, 185, 129, 0.12)'
                : 'rgba(239, 68, 68, 0.12)',
              border: `1px solid ${
                eligible ? '#10b981' : '#ef4444'
              }`,
              color: eligible ? '#34d399' : '#f87171',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontWeight: 800,
              fontSize: '0.9rem'
            }}
          >

            {eligible ? (
              <>
                <CheckCircle2 size={20} />
                YOU ARE ELIGIBLE FOR THIS SCHEME
              </>
            ) : (
              <>
                <AlertCircle size={20} />
                YOU ARE NOT ELIGIBLE FOR THIS SCHEME
              </>
            )}

          </div>
        )}


        {/* Scheme Title */}
        <h3
          style={{
            fontSize: '1.2rem',
            fontWeight: 700,
            color: '#ffffff',
            marginBottom: '8px'
          }}
        >
          {scheme.title}
        </h3>


        {/* Description */}
        <p
          style={{
            color: '#94a3b8',
            fontSize: '0.9rem',
            marginBottom: '16px',
            lineHeight: '1.5'
          }}
        >
          {scheme.description}
        </p>


        {/* Financial Benefit */}
        <div
          className="glass-panel"
          style={{
            padding: '10px 14px',
            marginBottom: '16px',
            borderLeft: '3px solid #60a5fa'
          }}
        >

          <div
            style={{
              fontSize: '0.75rem',
              color: '#94a3b8',
              textTransform: 'uppercase',
              fontWeight: 700
            }}
          >
            Financial Benefit
          </div>

          <div
            style={{
              fontSize: '0.95rem',
              fontWeight: 700,
              color: '#60a5fa'
            }}
          >
            {scheme.benefitAmount || 'See official portal'}
          </div>

        </div>


        {/* Eligibility Reasons */}
        {scheme.reasons && scheme.reasons.length > 0 && (

          <div style={{ marginBottom: '16px' }}>

            <div
              style={{
                fontSize: '0.8rem',
                fontWeight: 700,
                color: '#cbd5e1',
                marginBottom: '8px'
              }}
            >
              AI Eligibility Analysis:
            </div>


            <ul
              style={{
                listStyle: 'none',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
                padding: 0,
                margin: 0
              }}
            >

              {scheme.reasons.map((reason, idx) => {

                const isNegative =
                  reason.toLowerCase().includes('outside') ||
                  reason.toLowerCase().includes('exclusively') ||
                  reason.toLowerCase().includes('not eligible') ||
                  reason.toLowerCase().includes('does not');

                return (

                  <li
                    key={idx}
                    style={{
                      fontSize: '0.825rem',
                      color: isNegative
                        ? '#f87171'
                        : '#a7f3d0',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '6px',
                      lineHeight: '1.4'
                    }}
                  >

                    {isNegative ? (
                      <AlertCircle
                        size={14}
                        style={{
                          marginTop: '2px',
                          flexShrink: 0
                        }}
                      />
                    ) : (
                      <CheckCircle2
                        size={14}
                        style={{
                          marginTop: '2px',
                          flexShrink: 0
                        }}
                      />
                    )}

                    <span>{reason}</span>

                  </li>

                );

              })}

            </ul>

          </div>

        )}

      </div>


      {/* Buttons */}
      <div
        style={{
          display: 'flex',
          gap: '10px',
          marginTop: '12px'
        }}
      >

        {/* Official Portal */}
        {scheme.officialLink && (
          <a
            href={scheme.officialLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
            style={{
              flex: 1,
              fontSize: '0.85rem'
            }}
          >
            Official Portal

            <ExternalLink size={14} />

          </a>
        )}


        {/* Details */}
        <button
          onClick={() => onSelect && onSelect(scheme)}
          className="btn btn-primary"
          style={{
            flex: 1,
            fontSize: '0.85rem'
          }}
        >

          Details

          <ArrowRight size={14} />

        </button>

      </div>

    </div>
  );
};

export default SchemeCard;