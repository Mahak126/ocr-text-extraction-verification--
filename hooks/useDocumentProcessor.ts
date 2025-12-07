
import { useState, useCallback } from 'react';
import { AppStatus, DocumentData, ExtractedFields, VerificationResult } from '../types';
import { extractDocumentData, verifyDocumentData } from '../services/geminiService';

const initialFields: ExtractedFields = {
  fullName: '',
  dateOfBirth: '',
  idNumber: '',
  address: '',
};

export const useDocumentProcessor = () => {
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [document, setDocument] = useState<DocumentData | null>(null);
  const [fields, setFields] = useState<ExtractedFields>(initialFields);
  const [verificationResult, setVerificationResult] = useState<VerificationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const processFile = useCallback(async (docData: DocumentData) => {
    setDocument(docData);
    setStatus(AppStatus.EXTRACTING);
    setError(null);

    try {
      if (!docData.base64) throw new Error("File processing failed. Invalid image data.");
      
      const extractedData = await extractDocumentData(docData.base64);
      setFields(extractedData);
      setStatus(AppStatus.REVIEW);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to extract data. Please ensure the image is clear.");
      setStatus(AppStatus.ERROR);
    }
  }, []);

  const verifyData = useCallback(async () => {
    if (!document?.base64) return;
    setStatus(AppStatus.VERIFYING);
    setError(null);

    try {
      const result = await verifyDocumentData(document.base64, fields);
      setVerificationResult(result);
      setStatus(AppStatus.RESULTS);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Verification failed. Please try again.");
      setStatus(AppStatus.ERROR);
    }
  }, [document, fields]);

  const resetProcessor = useCallback(() => {
    setDocument(null);
    setFields(initialFields);
    setVerificationResult(null);
    setStatus(AppStatus.IDLE);
    setError(null);
  }, []);

  const clearError = useCallback(() => setError(null), []);

  return {
    status,
    document,
    fields,
    setFields,
    verificationResult,
    error,
    processFile,
    verifyData,
    resetProcessor,
    clearError
  };
};
