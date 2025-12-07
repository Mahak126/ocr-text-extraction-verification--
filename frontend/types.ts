
export enum AppStatus {
  IDLE = 'IDLE',
  UPLOADING = 'UPLOADING',
  PROCESSING = 'PROCESSING',
  REVIEW = 'REVIEW',
  VERIFYING = 'VERIFYING',
  RESULTS = 'RESULTS',
  ERROR = 'ERROR'
}

export interface ExtractedFields {
  fullName: string;
  dateOfBirth: string;
  idNumber: string;
  address: string;
  rawText?: string;
}

export interface VerificationResult {
  isValid: boolean;
  score: number;
  summary: string;
  fieldAnalysis: Record<string, { match: boolean; score: number }>;
}

export interface DocumentData {
  file: File | null;
  previewUrl: string | null;
}
