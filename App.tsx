import React, { useState } from 'react';
import { ProcessedClaim } from '../types';

interface ClaimsPageProps {
  processedClaims: ProcessedClaim[];
}

export default function ClaimsPage({ processedClaims }: ClaimsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'AUTO-PAY' | 'AUTO-REVIEW' | 'HOLD' | 'REJECT/INVESTIGATE'>('ALL');

  // Compute counts for each category
  const countAll = processedClaims.length;
  const countAutoPay = processedClaims.filter(c => c.verdict === 'AUTO-PAY').length;
  const countAutoReview = processedClaims.filter(c => c.verdict === 'AUTO-REVIEW').length;
  const countHold = processedClaims.filter(c => c.verdict === 'HOLD').length;
  const countInvestigate = processedClaims.filter(c => c.verdict === 'REJECT/INVESTIGATE').length;

  // Filter criteria logic
  const filteredClaims = processedClaims.filter((c) => {
    // Verdict filter
    const matchesFilter = activeFilter === 'ALL' || c.verdict === activeFilter;
    
    // Search query matches patient, provider, or diagnosis
    const searchableString = `${c.patient} ${c.provider} ${c.diagnosis} ${c.claimId}`.toLowerCase();
    const matchesSearch = searchableString.includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const getPillColor = (score: number) => {
    if (score <= 20) return '#06d6a0';
    if (score <= 50) return '#ffb703';
    if (score <= 80) return '#fb8500';
    return '#ef233c';
  };

  return (
    <div className="page active" id="page-claims">
      <div style={{ fontSize: '19px', fontWeight: 800, color: 'var(--navy)', marginBottom: '18px' }}>
        Claims Audit Register
      </div>
      
      <input 
        className="search-bar" 
        id="claims-search" 
        placeholder="🔍 Search patient, provider, or specific diagnosis..." 
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      <div className="filter-row">
        <button 
          className={`filter-btn ${activeFilter === 'ALL' ? 'on' : ''}`}
          onClick={() => setActiveFilter('ALL')}
        >
          All Claims ({countAll})
        </button>
        <button 
          className={`filter-btn ${activeFilter === 'AUTO-PAY' ? 'on' : ''}`}
          onClick={() => setActiveFilter('AUTO-PAY')}
        >
          ✅ Auto-Pay ({countAutoPay})
        </button>
        <button 
          className={`filter-btn ${activeFilter === 'AUTO-REVIEW' ? 'on' : ''}`}
          onClick={() => setActiveFilter('AUTO-REVIEW')}
        >
          🔍 Review ({countAutoReview})
        </button>
        <button 
          className={`filter-btn ${activeFilter === 'HOLD' ? 'on' : ''}`}
          onClick={() => setActiveFilter('HOLD')}
        >
          ⏸️ Hold ({countHold})
        </button>
        <button 
          className={`filter-btn ${activeFilter === 'REJECT/INVESTIGATE' ? 'on' : ''}`}
          onClick={() => setActiveFilter('REJECT/INVESTIGATE')}
        >
          🚨 Investigate ({countInvestigate})
        </button>
      </div>

      <div className="sec">
        <div className="tbl-wrap">
          <table>
            <thead>
              <tr>
                <th>Patient Details</th>
                <th>Claim Identification</th>
                <th>Financial Incurred</th>
                <th>Provider</th>
                <th>Reconciliation Status</th>
                <th>Risk Indicators</th>
                <th>Decision Verdict</th>
              </tr>
            </thead>
            <tbody id="claims-tbody">
              {filteredClaims.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: '30px', color: 'var(--muted)' }}>
                    No matching claims found.
                  </td>
                </tr>
              ) : (
                filteredClaims.map((c, i) => {
                  const pillColor = getPillColor(c.score);
                  return (
                    <tr key={i} className="claim-row-item">
                      <td><strong>{c.patient}</strong></td>
                      <td style={{ color: 'var(--muted)', fontFamily: 'monospace' }}>{c.claimId}</td>
                      <td style={{ fontWeight: 700 }}>RM {c.amount.toFixed(2)}</td>
                      <td style={{ fontSize: '11px' }}>{c.provider}</td>
                      <td><span style={{ fontWeight: 600 }}>{c.reconStatus}</span></td>
                      <td>
                        {c.flags.length === 0 ? (
                          <span style={{ color: '#aaa', fontSize: '11px' }}>No flags</span>
                        ) : (
                          c.flags.map((flag, flagIdx) => (
                            <span 
                              key={flagIdx} 
                              className="tag" 
                              style={{ background: `${pillColor}15`, color: pillColor }}
                            >
                              {flag.replace(/_/g, ' ')}
                            </span>
                          ))
                        )}
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <div className="score-ring" style={{ background: pillColor }}>
                            {c.score}
                          </div>
                          <span style={{ fontWeight: 700, color: pillColor, fontSize: '11px' }}>
                            {c.verdict}
                          </span>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
