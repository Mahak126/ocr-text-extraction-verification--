
const express = require('express');
const multer = require('multer');
const axios = require('axios');
const FormData = require('form-data');
const router = express.Router();

const upload = multer({ storage: multer.memoryStorage() });
const PYTHON_SERVICE_URL = 'http://localhost:8000/ocr';

router.post('/', upload.single('image'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No image provided' });

  try {
    // Forward image to Python TrOCR service
    const form = new FormData();
    form.append('file', req.file.buffer, { filename: req.file.originalname });

    const response = await axios.post(PYTHON_SERVICE_URL, form, {
      headers: { ...form.getHeaders() }
    });

    const rawText = response.data.text;
    
    // Simple RegEx parsing for demo (since we aren't using an LLM)
    // In a real app, you might use a named-entity recognition (NER) model here
    const extractedData = {
      fullName: rawText.match(/Name[:\s]+([A-Za-z\s]+)/i)?.[1]?.trim() || "",
      idNumber: rawText.match(/ID[:\s]+([A-Z0-9]+)/i)?.[1]?.trim() || "",
      dateOfBirth: rawText.match(/DOB[:\s]+(\d{4}-\d{2}-\d{2})/i)?.[1]?.trim() || "",
      address: "", // Address parsing is complex with Regex
      rawText: rawText
    };

    res.json(extractedData);
  } catch (error) {
    console.error('OCR Service Error:', error.message);
    res.status(500).json({ error: 'Failed to process document' });
  }
});

module.exports = router;
