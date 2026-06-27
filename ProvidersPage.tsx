import React, { useEffect, useRef } from 'react';
import { PipelineStep, LogEntry, Metrics } from '../types';

interface PipelinePageProps {
  steps: PipelineStep[];
  logs: LogEntry[];
  progress: number;
  currentLabel: string;
  isCompleted: boolean;
  metrics: Metrics;
  onLaunchDashboard: () => void;
}

export default function PipelinePage({
  steps,
  logs,
  progress,
  currentLabel,
  isCompleted,
  metrics,
  onLaunchDashboard
}: PipelinePageProps) {
  const logContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll logs as they stream in
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="page active" id="page-pipeline">
      <div style={{ fontSize: '19px', fontWeight: 800, color: 'var(--navy)', marginBottom: '18px' }}>
        ⚡ CIA™ Automated Security Verification
      </div>
      
      {/* Progress bar */}
      <div className="prog-bar">
        <div className="prog-fill" style={{ width: `${progress}%` }}></div>
      </div>
      <div id="prog-label" style={{ fontSize: '11px', color: 'var(--muted)', marginBottom: '16px' }}>
        {currentLabel}
      </div>

      <div className="pipeline-layout">
        {/* Agent steps column */}
        <div className="pipeline-col">
          <h3>🔁 Agent Cluster Execution</h3>
          <div id="pipe-steps">
            {steps.map((step, idx) => (
              <div key={idx} className={`p-step ${step.phase}`} id={`agent-step-${idx}`}>
                <div className="p-circ">{step.icon}</div>
                <div className="p-line"></div>
                <div className="p-info">
                  <div className="p-name">{step.name}</div>
                  <div className="p-desc">{step.desc}</div>
                  {step.result && <div className="p-result">{step.result}</div>}
                </div>
                <div className={`p-stat`} id={`agent-stat-${idx}`}>
                  {step.status}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Console stream column */}
        <div className="pipeline-col" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <h3>📡 Analytic Stream Output</h3>
          <div className="live-log" ref={logContainerRef} id="live-log">
            {logs.map((log, idx) => (
              <div key={idx} className={log.type}>
                [{log.timestamp}] {log.message}
              </div>
            ))}
          </div>
          
          {isCompleted && (
            <div id="pipe-verdict">
              <div className="verdict-bar">
                <div style={{ fontSize: '32px' }}>🎯</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '16px', fontWeight: 800 }}>Ecosystem Execution Finalized Successfully</div>
                  <div style={{ fontSize: '12px', opacity: 0.8, marginTop: '2px' }}>
                    Processed RM {metrics.totalAmount.toFixed(2)} · Secured RM {metrics.leakageSaved.toFixed(2)} Potential Leakage
                  </div>
                </div>
                <button 
                  className="btn btn-primary" 
                  onClick={onLaunchDashboard} 
                  style={{ flexShrink: 0 }}
                >
                  Launch Dashboard →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
