
import React from 'react';
import Header from './components/Header';
import UploadView from './components/views/UploadView';
import ReviewView from './components/views/ReviewView';
import ResultsView from './components/ResultsView';
import { AppStatus } from './types';
import { useDocumentProcessor } from './hooks/useDocumentProcessor';

const App: React.FC = () => {
  const {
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
  } = useDocumentProcessor();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pb-20">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {/* Error Notification */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg flex items-center justify-between animate-fade-in">
             <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{error}</span>
             </div>
             <button onClick={clearError} className="text-red-500 hover:text-red-700 font-bold">✕</button>
          </div>
        )}

        {/* View Switching Logic */}
        {status === AppStatus.IDLE && (
          <UploadView onFileSelect={processFile} />
        )}

        {(status === AppStatus.REVIEW || status === AppStatus.VERIFYING || status === AppStatus.EXTRACTING || status === AppStatus.ERROR) && document && (
          <ReviewView 
            status={status}
            document={document}
            fields={fields}
            onFieldsChange={setFields}
            onVerify={verifyData}
          />
        )}

        {status === AppStatus.RESULTS && verificationResult && (
           <ResultsView result={verificationResult} onReset={resetProcessor} />
        )}

      </main>
    </div>
  );
};

export default App;
