
import { GoogleGenAI, Type } from "@google/genai";
import { ExtractedFields, VerificationResult } from "../types";
import { APP_CONFIG } from "../config";

// The SDK automatically handles the API Key from process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const extractDocumentData = async (imageBase64: string): Promise<ExtractedFields> => {
  try {
    const response = await ai.models.generateContent({
      model: APP_CONFIG.API.EXTRACTION_MODEL,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: imageBase64,
            },
          },
          {
            text: `Extract the following fields from this document image:
            1. Full Name
            2. Date of Birth (YYYY-MM-DD format if possible)
            3. ID Number (Passport, Driver's License, or National ID)
            4. Address

            If a field is not visible or cannot be extracted, return an empty string.
            Return the result in JSON format.`
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            fullName: { type: Type.STRING },
            dateOfBirth: { type: Type.STRING },
            idNumber: { type: Type.STRING },
            address: { type: Type.STRING },
          },
          required: ["fullName", "dateOfBirth", "idNumber", "address"],
        },
      },
    });

    if (!response.text) {
      throw new Error("No text response from Gemini.");
    }

    const data = JSON.parse(response.text) as ExtractedFields;
    return data;
  } catch (error) {
    console.error("Extraction Error:", error);
    throw new Error("Failed to extract data from the document.");
  }
};

export const verifyDocumentData = async (
  imageBase64: string,
  userProvidedData: ExtractedFields
): Promise<VerificationResult> => {
  try {
    const response = await ai.models.generateContent({
      model: APP_CONFIG.API.VERIFICATION_MODEL,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: imageBase64,
            },
          },
          {
            text: `You are a strict Data Verification Officer. 
            I will provide you with data that a user has submitted based on the attached document image.
            
            User Submitted Data:
            ${JSON.stringify(userProvidedData, null, 2)}

            Your Task:
            1. Compare each field in the submitted data against the text visible in the image.
            2. Determine if the data matches. Minor typos (1-2 characters) can be considered a 'match' but with lower confidence.
            3. Provide a confidence score (0-100) for each field.
            4. Provide an overall confidence score for the document validity.
            5. Provide a short summary of the verification.

            Return the result in strict JSON format.`
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overallConfidence: { type: Type.NUMBER, description: "0-100 score of overall document match" },
            isAuthenticLikely: { type: Type.BOOLEAN },
            summary: { type: Type.STRING },
            fields: {
              type: Type.OBJECT,
              properties: {
                fullName: {
                  type: Type.OBJECT,
                  properties: {
                    match: { type: Type.BOOLEAN },
                    confidence: { type: Type.NUMBER },
                    extractedValue: { type: Type.STRING },
                    providedValue: { type: Type.STRING },
                    remarks: { type: Type.STRING },
                  }
                },
                dateOfBirth: {
                   type: Type.OBJECT,
                   properties: {
                    match: { type: Type.BOOLEAN },
                    confidence: { type: Type.NUMBER },
                    extractedValue: { type: Type.STRING },
                    providedValue: { type: Type.STRING },
                    remarks: { type: Type.STRING },
                  }
                },
                idNumber: {
                   type: Type.OBJECT,
                   properties: {
                    match: { type: Type.BOOLEAN },
                    confidence: { type: Type.NUMBER },
                    extractedValue: { type: Type.STRING },
                    providedValue: { type: Type.STRING },
                    remarks: { type: Type.STRING },
                  }
                },
                address: {
                   type: Type.OBJECT,
                   properties: {
                    match: { type: Type.BOOLEAN },
                    confidence: { type: Type.NUMBER },
                    extractedValue: { type: Type.STRING },
                    providedValue: { type: Type.STRING },
                    remarks: { type: Type.STRING },
                  }
                },
              }
            }
          },
        },
      },
    });

    if (!response.text) {
      throw new Error("No verification response from Gemini.");
    }

    return JSON.parse(response.text) as VerificationResult;
  } catch (error) {
    console.error("Verification Error:", error);
    throw new Error("Failed to verify document data.");
  }
};
