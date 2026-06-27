import React from 'react';
import { DuplicateCluster } from '../types';

interface DuplicatesPageProps {
  duplicates: DuplicateCluster[];
}

export default function DuplicatesPage({ duplicates }: DuplicatesPageProps) {
  if (duplicates.length === 0) {
    return (
      <div className="page active" id="page-duplicates">
        <div style={{ fontSize: '19px', fontWeight: 800, color: 'var(--navy)', marginBottom: '18px' }}>
          Duplicate & Ghost Claim Vectors
        </div>
        <div className="empty">
          <div className="e-icon">✅</div>
          <h3>Zero duplicate footprints mapped</h3>
        </div>
      </div>
    );
  }

  return (
    <div className="page active" id="page-duplicates">
      <div style={{ fontSize: '19px', fontWeight: 800, color: 'var(--navy)', marginBottom: '18px' }}>
        Duplicate & Ghost Claim Vectors
      </div>
      
      <div className="sec">
        <div className="sec-title">Spatial-Temporal Identification Matrix</div>
        <div className="tbl-wrap">
          <table>
            <thead>
              <tr>
                <th>Target Patient</th>
                <th>Submission Node A</th>
                <th>Submission Node B</th>
                <th>Calculated Match Confidence</th>
              </tr>
            </thead>
            <tbody>
              {duplicates.map((d, i) => (
                <tr key={i}>
                  <td><strong>{d.c1.patient}</strong></td>
                  <td>
                    ID: {d.c1.claimId}<br />
                    Date: {d.c1.date}<br />
                    <strong>RM {d.c1.amount.toFixed(2)}</strong>
                  </td>
                  <td>
                    ID: {d.c2.claimId}<br />
                    Date: {d.c2.date}<br />
                    <strong>RM {d.c2.amount.toFixed(2)}</strong>
                  </td>
                  <td>
                    <span style={{ color: 'var(--red)', fontWeight: 800, fontSize: '14px' }}>
                      {d.probability}% Risk
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
