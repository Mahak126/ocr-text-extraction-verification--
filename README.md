
# DocuVerify Local (TrOCR + Node.js)

A full-stack on-premise OCR solution using Microsoft's TrOCR, a Node.js API Gateway, and a React Frontend.

## 📂 Project Structure

```
/
├── frontend/          # React UI (Vite)
├── backend/           # Node.js Express API
└── trocr-service/     # Python FastAPI + PyTorch/Transformers
```

## 🚀 Local Setup Instructions

### 1. Python OCR Service (Port 8000)
Run the AI microservice that handles the heavy lifting (TrOCR).

```bash
cd trocr-service
# Recommended: Create a venv
python -m venv venv
source venv/bin/activate  # or venv\Scripts\activate on Windows
pip install -r requirements.txt
python app.py
```

### 2. Backend API (Port 3000)
Run the middleware that bridges Frontend and Python service.

```bash
cd backend
npm install
node app.js
```

### 3. Frontend (Port 5173)
Run the React application.

```bash
cd frontend
npm install
npm run dev
```

## ⚠️ Browser Preview Note
This environment is a static container. You will see "Network Error" if you try to upload a file here, as the backend servers are not running.
