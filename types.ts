export enum AppStatus {
  IDLE = 'IDLE',
  EXTRACTING = 'EXTRACTING',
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
}

export interface FieldVerification {
  match: boolean;
  confidence: number; // 0-100
  extractedValue: string; // What the AI sees now
  providedValue: string; // What the user submitted
  remarks: string;
}

export interface VerificationResult {
  overallConfidence: number;
  isAuthenticLikely: boolean;
  fields: {
    fullName: FieldVerification;
    dateOfBirth: FieldVerification;
    idNumber: FieldVerification;
    address: FieldVerification;
  };
  summary: string;
}

export interface DocumentData {
  file: File | null;
  previewUrl: string | null;
  base64: string | null;
}
