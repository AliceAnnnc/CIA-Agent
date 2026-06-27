import React, { useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';
import { Metrics, ProcessedClaim } from '../types';

interface DashboardPageProps {
  metrics: Metrics;
  processedClaims: ProcessedClaim[];
  duplicatesCount: number;
}

export default function DashboardPage({
  metrics,
  processedClaims,
  duplicatesCount
}: DashboardPageProps) {
  const donutCanvasRef = useRef<HTMLCanvasElement>(null);
  const barsCanvasRef = useRef<HTMLCanvasElement>(null);
  const donutChartRef = useRef<Chart | null>(null);
  const barsChartRef = useRef<Chart | null>(null);

  useEffect(() => {
    // Render charts
    if (donutCanvasRef.current) {
      if (donutChartRef.current) {
        donutChartRef.current.destroy();
      }
      
      donutChartRef.current = new Chart(donutCanvasRef.current, {
        type: 'doughnut',
        data: {
          labels: ['Low Risk', 'Moderate Risk', 'High Risk', 'Critical Outliers'],
          datasets: [{
            data: [
              metrics.autoPayCount, 
              metrics.autoReviewCount, 
              metrics.holdCount, 
              metrics.rejectCount
            ],
            backgroundColor: ['#06d6a0', '#ffb703', '#fb8500', '#ef233c'],
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '75%',
          plugins: {
            legend: {
              position: 'bottom',
              labels: {
                boxWidth: 12,
                font: {
                  size: 11
                }
              }
            }
          }
        }
      });
    }

    if (barsCanvasRef.current) {
      if (barsChartRef.current) {
        barsChartRef.current.destroy();
      }

      const sortedHigh = [...processedClaims]
        .sort((a, b) => b.amount - a.amount)
        .slice(0, 12);

      barsChartRef.current = new Chart(barsCanvasRef.current, {
        type: 'bar',
        data: {
          labels: sortedHigh.map(c => c.patient.length > 12 ? `${c.patient.substring(0, 10)}...` : c.patient),
          datasets: [{
            label: 'Incurred Amount (RM)',
            data: sortedHigh.map(c => c.amount),
            backgroundColor: sortedHigh.map(c => {
              if (c.score <= 20) return '#06d6a0';
              if (c.score <= 50) return '#ffb703';
              if (c.score <= 80) return '#fb8500';
              return '#ef233c';
            }),
            borderRadius: 4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: false
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              ticks: {
                font: {
                  size: 10
                }
              }
            },
            x: {
              ticks: {
                font: {
                  size: 9
                }
              }
            }
          }
        }
      });
    }

    // Cleanup charts on unmount
    return () => {
      if (donutChartRef.current) {
        donutChartRef.current.destroy();
        donutChartRef.current = null;
      }
      if (barsChartRef.current) {
        barsChartRef.current.destroy();
        barsChartRef.current = null;
      }
    };
  }, [metrics, processedClaims]);

  return (
    <div className="page active" id="page-dashboard">
      <div style={{ fontSize: '19px', fontWeight: 800, color: 'var(--navy)', marginBottom: '20px' }}>
        Executive Governance Dashboard
      </div>

      <div className="kpi-grid">
        <div className="kpi" style={{ '--a': 'var(--navy)' } as React.CSSProperties}>
          <div className="kpi-l">Total Claims Ingested</div>
          <div className="kpi-v">{metrics.totalCount}</div>
          <div className="kpi-s">RM {metrics.totalAmount.toFixed(2)}</div>
        </div>
        <div className="kpi" style={{ '--a': 'var(--red)' } as React.CSSProperties}>
          <div className="kpi-l">Unitemized Invoices</div>
          <div className="kpi-v">{metrics.missingItemization}</div>
          <div className="kpi-s">Lacks sub-breakdowns</div>
        </div>
        <div className="kpi" style={{ '--a': 'var(--amber)' } as React.CSSProperties}>
          <div className="kpi-l">Duplicate Clusters</div>
          <div className="kpi-v">{duplicatesCount}</div>
          <div className="kpi-s">Potential Ghost Invoices</div>
        </div>
        <div className="kpi" style={{ '--a': 'var(--green)' } as React.CSSProperties}>
          <div className="kpi-l">Leakage Mitigated</div>
          <div className="kpi-v">RM {metrics.leakageSaved.toFixed(0)}</div>
          <div className="kpi-s">Secured Funds</div>
        </div>
        <div className="kpi" style={{ '--a': 'var(--teal)' } as React.CSSProperties}>
          <div className="kpi-l">Auto-Pay Enacted</div>
          <div className="kpi-v">{metrics.autoPayCount}</div>
          <div className="kpi-s">Low Risk Assets</div>
        </div>
        <div className="kpi" style={{ '--a': 'var(--orange)' } as React.CSSProperties}>
          <div className="kpi-l">Suspended Runs</div>
          <div className="kpi-v">{metrics.holdCount + metrics.rejectCount}</div>
          <div className="kpi-s">Awaiting Verification</div>
        </div>
      </div>

      <div className="dec-grid">
        <div className="dec-card" style={{ background: 'rgba(6,214,160,.08)', border: '1.5px solid rgba(6,214,160,.2)' }}>
          <div className="dec-n" style={{ color: '#059669' }}>{metrics.autoPayCount}</div>
          <div className="dec-l" style={{ color: '#059669', fontWeight: 700 }}>✅ AUTO-PAY APPROVED</div>
        </div>
        <div className="dec-card" style={{ background: 'rgba(255,183,3,.08)', border: '1.5px solid rgba(255,183,3,.2)' }}>
          <div className="dec-n" style={{ color: '#b45309' }}>{metrics.autoReviewCount}</div>
          <div className="dec-l" style={{ color: '#b45309', fontWeight: 700 }}>🔍 ESCALATE TO REVIEW</div>
        </div>
        <div className="dec-card" style={{ background: 'rgba(251,133,0,.08)', border: '1.5px solid rgba(251,133,0,.2)' }}>
          <div className="dec-n" style={{ color: '#c2410c' }}>{metrics.holdCount}</div>
          <div className="dec-l" style={{ color: '#c2410c', fontWeight: 700 }}>⏸️ ADMINISTRATIVE HOLD</div>
        </div>
        <div className="dec-card" style={{ background: 'rgba(239,35,60,.08)', border: '1.5px solid rgba(239,35,60,.2)' }}>
          <div className="dec-n" style={{ color: '#ef233c' }}>{metrics.rejectCount}</div>
          <div className="dec-l" style={{ color: '#ef233c', fontWeight: 700 }}>🚨 REJECT / FORENSIC RUN</div>
        </div>
      </div>

      <div className="charts-row">
        <div className="chart-card">
          <h3>System Integrity Volatility Distribution</h3>
          <div style={{ height: '180px', position: 'relative' }}>
            <canvas ref={donutCanvasRef} id="canvas-donut"></canvas>
          </div>
        </div>
        <div className="chart-card">
          <h3>Top Invoiced Outliers Enacted (Color coded by risk profile)</h3>
          <div style={{ height: '220px', position: 'relative' }}>
            <canvas ref={barsCanvasRef} id="canvas-bars"></canvas>
          </div>
        </div>
      </div>
    </div>
  );
}
