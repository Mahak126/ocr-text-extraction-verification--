
import { ExtractedFields, VerificationResult } from '../types';

const API_BASE = 'http://localhost:3000/api';

export const extractText = async (file: File): Promise<ExtractedFields> => {
  const formData = new FormData();
  formData.append('image', file);

  try {
    const response = await fetch(`${API_BASE}/extract`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Backend Error: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Extraction failed", error);
    throw new Error("Could not connect to Backend API. Ensure Node.js server is running on port 3000.");
  }
};

export const verifyData = async (originalText: string, userFields: ExtractedFields): Promise<VerificationResult> => {
  try {
    const response = await fetch(`${API_BASE}/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ originalText, userFields }),
    });

    if (!response.ok) throw new Error("Verification failed");
    return await response.json();
  } catch (error) {
    throw new Error("Backend verification failed.");
  }
};
