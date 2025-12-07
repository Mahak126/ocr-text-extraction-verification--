
import React, { useState } from 'react';
import { AppStatus, DocumentData, ExtractedFields, VerificationResult } from './types';
import { extractText, verifyData } from './services/api';

const App: React.FC = () => {
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [doc, setDoc] = useState<DocumentData>({ file: null, previewUrl: null });
  const [fields, setFields] = useState<ExtractedFields>({ fullName: '', dateOfBirth: '', idNumber: '', address: '' });
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setDoc({ file, previewUrl: URL.createObjectURL(file) });
      setStatus(AppStatus.PROCESSING);
      setError(null);
      
      try {
        const data = await extractText(file);
        setFields(data);
        setStatus(AppStatus.REVIEW);
      } catch (err: any) {
        setError(err.message);
        setStatus(AppStatus.ERROR);
      }
    }
  };

  const handleVerify = async () => {
    setStatus(AppStatus.VERIFYING);
    try {
      // In this architecture, we send the raw text (if kept) or rely on backend to re-verify
      // For simplicity, we send current fields to be checked against heuristic rules
      const res = await verifyData(fields.rawText || "", fields);
      setResult(res);
      setStatus(AppStatus.RESULTS);
    } catch (err: any) {
      setError(err.message);
      setStatus(AppStatus.ERROR);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8 font-sans text-slate-800">
      <header className="max-w-4xl mx-auto mb-12 flex items-center gap-4">
        <div className="w-10 h-10 bg-indigo-700 rounded-lg text-white flex items-center justify-center font-bold">DV</div>
        <h1 className="text-2xl font-bold text-slate-900">DocuVerify Local</h1>
      </header>

      <main className="max-w-4xl mx-auto">
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 text-red-700">
            <p className="font-bold">Error</p>
            <p>{error}</p>
          </div>
        )}

        {status === AppStatus.IDLE && (
          <div className="border-2 border-dashed border-slate-300 rounded-xl p-12 text-center bg-white">
            <input type="file" onChange={handleFileChange} className="hidden" id="file" accept="image/*" />
            <label htmlFor="file" className="cursor-pointer inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition">
              Select Document
            </label>
            <p className="mt-4 text-slate-500">Supports JPG, PNG (Processed locally via TrOCR)</p>
          </div>
        )}

        {(status === AppStatus.PROCESSING || status === AppStatus.VERIFYING) && (
          <div className="text-center py-20">
            <div className="animate-spin w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-lg font-medium text-slate-600">Processing with Local AI Models...</p>
          </div>
        )}

        {status === AppStatus.REVIEW && (
          <div className="grid grid-cols-2 gap-8">
            <div className="bg-white p-4 rounded-xl border shadow-sm">
              <img src={doc.previewUrl!} className="w-full h-auto rounded" alt="Preview" />
            </div>
            <div className="bg-white p-6 rounded-xl border shadow-sm">
              <h2 className="text-xl font-bold mb-4">Extracted Data</h2>
              <div className="space-y-4">
                {Object.entries(fields).map(([key, val]) => {
                  if (key === 'rawText') return null;
                  return (
                    <div key={key}>
                      <label className="block text-sm font-medium text-slate-600 uppercase mb-1">{key}</label>
                      <input 
                        value={val as string} 
                        onChange={(e) => setFields({...fields, [key]: e.target.value})}
                        className="w-full border border-slate-300 rounded px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                      />
                    </div>
                  );
                })}
              </div>
              <button onClick={handleVerify} className="w-full mt-6 bg-emerald-600 text-white py-3 rounded-lg font-bold hover:bg-emerald-700">
                Verify Data
              </button>
            </div>
          </div>
        )}

        {status === AppStatus.RESULTS && result && (
          <div className="bg-white p-8 rounded-xl border shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Verification Report</h2>
              <span className={`px-4 py-1 rounded-full font-bold ${result.isValid ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                {result.isValid ? 'VALID' : 'SUSPICIOUS'}
              </span>
            </div>
            <p className="mb-6 text-slate-600">{result.summary}</p>
            <button onClick={() => setStatus(AppStatus.IDLE)} className="text-indigo-600 font-medium hover:underline">
              Process Another Document
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
