
const express = require('express');
const router = express.Router();

router.post('/', (req, res) => {
  const { originalText, userFields } = req.body;
  
  // Heuristic Verification (Self-hosted logic, no Cloud AI)
  // Check if user provided fields exist in the raw OCR text
  
  let matchCount = 0;
  let totalFields = 0;
  const analysis = {};
  
  Object.entries(userFields).forEach(([key, value]) => {
    if (key === 'rawText' || !value) return;
    totalFields++;
    
    const isMatch = originalText.toLowerCase().includes(String(value).toLowerCase());
    if (isMatch) matchCount++;
    
    analysis[key] = {
      match: isMatch,
      score: isMatch ? 100 : 0
    };
  });
  
  const score = totalFields > 0 ? (matchCount / totalFields) * 100 : 0;
  
  res.json({
    isValid: score > 70,
    score,
    summary: score > 70 ? "Data appears consistent with document." : "Discrepancies found.",
    fieldAnalysis: analysis
  });
});

module.exports = router;
