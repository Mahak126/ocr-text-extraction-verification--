
const express = require('express');
const cors = require('cors');
const extractRoutes = require('./routes/extract');
const verifyRoutes = require('./routes/verify');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/extract', extractRoutes);
app.use('/api/verify', verifyRoutes);

app.get('/', (req, res) => {
  res.send('DocuVerify Backend is running');
});

app.listen(PORT, () => {
  console.log(`Backend Server running on port ${PORT}`);
});
