
export const APP_CONFIG = {
  NAME: "DocuVerify OCR",
  VERSION: "1.0.0",
  API: {
    // We use the Flash model for speed and efficiency in OCR tasks
    EXTRACTION_MODEL: "gemini-2.5-flash",
    VERIFICATION_MODEL: "gemini-2.5-flash",
  },
  UI: {
    MAX_FILE_SIZE_MB: 5,
    ALLOWED_TYPES: ["image/jpeg", "image/png", "image/webp"],
  }
};
