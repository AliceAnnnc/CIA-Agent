import React, { useRef, useState } from 'react';
import * as XLSX from 'xlsx';
import { RawClaim, MedicationBreakdown } from '../types';

interface UploadPageProps {
  onRawDataLoaded: (claims: RawClaim[], fileName: string) => void;
  onItemDataLoaded: (breakdowns: { [key: string]: MedicationBreakdown[] }, fileName: string, totalItems: number) => void;
  rawFileName: string;
  itemFileName: string;
  rawCount: number;
  itemCount: number;
  onProceed: () => void;
}

export default function UploadPage({
  onRawDataLoaded,
  onItemDataLoaded,
  rawFileName,
  itemFileName,
  rawCount,
  itemCount,
  onProceed
}: UploadPageProps) {
  const rawInputRef = useRef<HTMLInputElement>(null);
  const itemInputRef = useRef<HTMLInputElement>(null);

  const [rawDragActive, setRawDragActive] = useState(false);
  const [itemDragActive, setItemDragActive] = useState(false);

  const handleRawFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) parseRawFile(file);
  };

  const handleItemFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) parseItemFile(file);
  };

  const parseRawFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const data = new Uint8Array(evt.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array', cellDates: true });
        const sheet = workbook.Sheets['rptRawData'] || workbook.Sheets[workbook.SheetNames[0]];
        const list = XLSX.utils.sheet_to_json<RawClaim>(sheet, { defval: '' });
        onRawDataLoaded(list, file.name);
      } catch (err) {
        alert('Failed to parse Raw Claims File. Please ensure it is a valid Excel spreadsheet.');
      }
    };
    reader.readAsArrayBuffer(file);
  };

  const parseItemFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const data = new Uint8Array(evt.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array', cellDates: true });
        const sheet = workbook.Sheets['Claim Details'] || workbook.Sheets[workbook.SheetNames[0]];
        const list = XLSX.utils.sheet_to_json<MedicationBreakdown>(sheet, { defval: '' });
        
        // Group by Claim ID
        const breakMap: { [key: string]: MedicationBreakdown[] } = {};
        list.forEach((item) => {
          const cid = String(item['Claim ID'] || '').trim();
          if (!breakMap[cid]) {
            breakMap[cid] = [];
          }
          breakMap[cid].push(item);
        });

        onItemDataLoaded(breakMap, file.name, list.length);
      } catch (err) {
        alert('Failed to parse Medication Breakdown File. Please ensure it is a valid Excel spreadsheet.');
      }
    };
    reader.readAsArrayBuffer(file);
  };

  // Drag and drop support
  const handleDrag = (e: React.DragEvent, zone: 'raw' | 'item', active: boolean) => {
    e.preventDefault();
    e.stopPropagation();
    if (zone === 'raw') {
      setRawDragActive(active);
    } else {
      setItemDragActive(active);
    }
  };

  const handleDrop = (e: React.DragEvent, zone: 'raw' | 'item') => {
    e.preventDefault();
    e.stopPropagation();
    if (zone === 'raw') {
      setRawDragActive(false);
      const file = e.dataTransfer.files?.[0];
      if (file) parseRawFile(file);
    } else {
      setItemDragActive(false);
      const file = e.dataTransfer.files?.[0];
      if (file) parseItemFile(file);
    }
  };

  return (
    <div className="page active" id="page-upload">
      <div className="upload-hero">
        <h1>Claims Ingestion System</h1>
        <p>Upload your operational claims and detailed medical breakdowns. Our structural mapping matches them automatically.</p>
      </div>
      
      <div className="upload-container">
        {/* Raw Data Zone */}
        <div 
          className={`dropzone ${rawFileName ? 'loaded' : ''} ${rawDragActive ? 'drag' : ''}`}
          id="dz-raw" 
          onClick={() => rawInputRef.current?.click()}
          onDragOver={(e) => handleDrag(e, 'raw', true)}
          onDragLeave={(e) => handleDrag(e, 'raw', false)}
          onDrop={(e) => handleDrop(e, 'raw')}
        >
          <div className="file-badge-overlay">LOADED</div>
          <div className="dz-icon">📊</div>
          <h3>1. Raw Claims File</h3>
          <button 
            type="button"
            className="dz-btn" 
            onClick={(e) => {
              e.stopPropagation();
              rawInputRef.current?.click();
            }}
          >
            📂 Ingest Raw
          </button>
          <input 
            type="file" 
            id="input-raw" 
            ref={rawInputRef}
            style={{ display: 'none' }}
            accept=".xlsx,.xls" 
            onChange={handleRawFileSelect}
          />
        </div>

        {/* Itemized Breakdown Zone */}
        <div 
          className={`dropzone ${itemFileName ? 'loaded' : ''} ${itemDragActive ? 'drag' : ''}`}
          id="dz-item" 
          onClick={() => itemInputRef.current?.click()}
          onDragOver={(e) => handleDrag(e, 'item', true)}
          onDragLeave={(e) => handleDrag(e, 'item', false)}
          onDrop={(e) => handleDrop(e, 'item')}
        >
          <div className="file-badge-overlay">LOADED</div>
          <div className="dz-icon">💊</div>
          <h3>2. Medication Breakdown</h3>
          <button 
            type="button"
            className="dz-btn" 
            onClick={(e) => {
              e.stopPropagation();
              itemInputRef.current?.click();
            }}
          >
            📂 Ingest Itemization
          </button>
          <input 
            type="file" 
            id="input-item" 
            ref={itemInputRef}
            style={{ display: 'none' }}
            accept=".xlsx,.xls" 
            onChange={handleItemFileSelect}
          />
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: '10px' }}>
         <button 
           className="btn btn-primary" 
           id="btn-proceed" 
           onClick={onProceed} 
           style={{ padding: '14px 40px', fontSize: '14px' }}
           disabled={rawCount === 0}
         >
           ⚡ Initialize Agent Architecture
         </button>
      </div>

      {/* Decorative standard structure info below the dropzones */}
      <div style={{ marginTop: '40px' }} className="recent-section">
        <h3>Standard Clinical File Specifications</h3>
        <div className="format-grid">
          <div className="fmt-card">
            <div className="fmt-icon">📁</div>
            <div className="fmt-title">Excel Format (.xlsx)</div>
            <div className="fmt-desc">Both systems support standard Excel formats with multiple sheet options.</div>
          </div>
          <div className="fmt-card">
            <div className="fmt-icon">📋</div>
            <div className="fmt-title">Uniquely Identified</div>
            <div className="fmt-desc">"Claim No" is auto-linked to "Claim ID" in the Medication sub-sheet.</div>
          </div>
          <div className="fmt-card">
            <div className="fmt-icon">🛡️</div>
            <div className="fmt-title">Integrity Verification</div>
            <div className="fmt-desc">Checks for double submissions, pricing inflation, and unitemized gaps.</div>
          </div>
          <div className="fmt-card">
            <div className="fmt-icon">🔍</div>
            <div className="fmt-title">Operational Flags</div>
            <div className="fmt-desc">Risk scores drive automatic routing (Auto-Pay vs Forensic Inquest).</div>
          </div>
        </div>
      </div>
    </div>
  );
}
