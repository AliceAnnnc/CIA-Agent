export interface RawClaim {
  'Claim No'?: string;
  'Patient Name'?: string;
  'Consult Date'?: string | Date;
  'Amount Incurred'?: number | string;
  'Amt Incurred'?: number | string;
  'Medical Providers'?: string;
  'Diagnosis'?: string;
  'Doctor'?: string;
  'IsPanel'?: string | boolean;
  [key: string]: any;
}

export interface MedicationBreakdown {
  'Claim ID'?: string;
  'Consult Fee'?: number | string;
  'Drug Price'?: number | string;
  'Drug Qty'?: number | string;
  'Drug Desc'?: string;
  'Amt Incurred'?: number | string;
  [key: string]: any;
}

export interface ProcessedClaim {
  claimId: string;
  patient: string;
  date: string;
  amount: number;
  provider: string;
  diagnosis: string;
  doctor: string;
  isPanel: boolean;
  items: MedicationBreakdown[];
  reconStatus: string;
  flags: string[];
  score: number;
  verdict: 'ALL' | 'AUTO-PAY' | 'AUTO-REVIEW' | 'HOLD' | 'REJECT/INVESTIGATE' | '';
}

export interface DuplicateCluster {
  c1: ProcessedClaim;
  c2: ProcessedClaim;
  probability: number;
}

export interface ProviderIntegrity {
  name: string;
  totalClaims: number;
  totalAmt: number;
  missingItemsCount: number;
  duplicateCount: number;
  score: number;
}

export interface Incident {
  id: string;
  title: string;
  desc: string;
  severity: 'CRITICAL' | 'HIGH RISK' | 'INFO' | string;
  action: string;
}

export interface Metrics {
  totalCount: number;
  totalAmount: number;
  autoPayCount: number;
  autoReviewCount: number;
  holdCount: number;
  rejectCount: number;
  missingItemization: number;
  leakageSaved: number;
}

export interface LogEntry {
  timestamp: string;
  message: string;
  type: 'log-info' | 'log-ok' | 'log-warn' | 'log-err' | 'log-dim';
}

export interface PipelineStep {
  icon: string;
  name: string;
  desc: string;
  phase: 'pending' | 'running' | 'done';
  status: string;
  result: string;
}
