import React from 'react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  rawFileName: string;
  rawFileMeta: string;
  itemFileName: string;
  itemFileMeta: string;
  duplicatesCount: number;
  incidentsCount: number;
  pipelineCompleted: boolean;
  hasAnalyzed: boolean;
}

export default function Sidebar({
  activeTab,
  setActiveTab,
  rawFileName,
  rawFileMeta,
  itemFileName,
  itemFileMeta,
  duplicatesCount,
  incidentsCount,
  pipelineCompleted,
  hasAnalyzed
}: SidebarProps) {
  return (
    <aside id="sb">
      <div className="sb-logo">
        <div className="sb-brand">Heydoc Health</div>
        <div className="sb-title">CIA™</div>
        <div className="sb-sub">Claim Integrity Agents<br />AI-Powered FWA Platform</div>
      </div>
      <nav>
        <a 
          className={activeTab === 'upload' ? 'active' : ''} 
          onClick={() => setActiveTab('upload')}
        >
          <span className="ni">📁</span> Upload Files
        </a>
        <a 
          className={activeTab === 'pipeline' ? 'active' : ''} 
          onClick={() => setActiveTab('pipeline')}
        >
          <span className="ni">⚡</span> Run Agents 
          <span className={`nb ${pipelineCompleted ? 'show' : ''}`} style={{ background: 'var(--green)' }}>✓</span>
        </a>
        <a 
          className={activeTab === 'dashboard' ? 'active' : ''} 
          onClick={() => {
            if (hasAnalyzed) {
              setActiveTab('dashboard');
            }
          }}
          style={{ opacity: hasAnalyzed ? 1 : 0.5, cursor: hasAnalyzed ? 'pointer' : 'not-allowed' }}
          title={hasAnalyzed ? '' : 'Please run agent engine first'}
        >
          <span className="ni">📊</span> Dashboard 
          {hasAnalyzed && activeTab !== 'dashboard' && <span className="nb show">NEW</span>}
        </a>
        <a 
          className={activeTab === 'claims' ? 'active' : ''} 
          onClick={() => {
            if (hasAnalyzed) {
              setActiveTab('claims');
            }
          }}
          style={{ opacity: hasAnalyzed ? 1 : 0.5, cursor: hasAnalyzed ? 'pointer' : 'not-allowed' }}
          title={hasAnalyzed ? '' : 'Please run agent engine first'}
        >
          <span className="ni">📋</span> Claims Register
        </a>
        <a 
          className={activeTab === 'duplicates' ? 'active' : ''} 
          onClick={() => {
            if (hasAnalyzed) {
              setActiveTab('duplicates');
            }
          }}
          style={{ opacity: hasAnalyzed ? 1 : 0.5, cursor: hasAnalyzed ? 'pointer' : 'not-allowed' }}
          title={hasAnalyzed ? '' : 'Please run agent engine first'}
        >
          <span className="ni">👥</span> Duplicates 
          {hasAnalyzed && duplicatesCount > 0 && <span className="nb show">{duplicatesCount}</span>}
        </a>
        <a 
          className={activeTab === 'providers' ? 'active' : ''} 
          onClick={() => {
            if (hasAnalyzed) {
              setActiveTab('providers');
            }
          }}
          style={{ opacity: hasAnalyzed ? 1 : 0.5, cursor: hasAnalyzed ? 'pointer' : 'not-allowed' }}
          title={hasAnalyzed ? '' : 'Please run agent engine first'}
        >
          <span className="ni">🏥</span> Providers
        </a>
        <a 
          className={activeTab === 'incidents' ? 'active' : ''} 
          onClick={() => {
            if (hasAnalyzed) {
              setActiveTab('incidents');
            }
          }}
          style={{ opacity: hasAnalyzed ? 1 : 0.5, cursor: hasAnalyzed ? 'pointer' : 'not-allowed' }}
          title={hasAnalyzed ? '' : 'Please run agent engine first'}
        >
          <span className="ni">🚨</span> Incidents 
          {hasAnalyzed && incidentsCount > 0 && <span className="nb show">{incidentsCount}</span>}
        </a>
      </nav>
      
      <div className="file-status-box">
        <div className="fs-title">Raw Data File</div>
        <div className="fs-name">{rawFileName || 'Missing'}</div>
        <div className="fs-meta">{rawFileMeta || 'Please upload file'}</div>
      </div>
      <div className="file-status-box">
        <div className="fs-title">Itemized File</div>
        <div className="fs-name">{itemFileName || 'Optional'}</div>
        <div className="fs-meta">{itemFileMeta || 'Ready for breakdown'}</div>
      </div>
    </aside>
  );
}
