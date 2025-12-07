import React from 'react';
import { VerificationResult, FieldVerification } from '../types';
import { getConfidenceColor, formatConfidence } from '../utils/fileHelpers';

interface ResultsViewProps {
  result: VerificationResult;
  onReset: () => void;
}

const FieldResult: React.FC<{ label: string; data: FieldVerification }> = ({ label, data }) => {
  const statusColor = data.match ? 'text-emerald-600' : 'text-rose-600';
  const statusIcon = data.match ? (
    <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  ) : (
    <svg className="w-5 h-5 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  );

  return (
    <div className="bg-white p-4 rounded-lg border border-slate-200 hover:shadow-sm transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-slate-700">{label}</h3>
        <div className="flex items-center space-x-2">
          <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${getConfidenceColor(data.confidence)}`}>
            {formatConfidence(data.confidence)} Conf.
          </span>
          {statusIcon}
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        <div className="bg-slate-50 p-2 rounded border border-slate-100">
          <span className="block text-xs text-slate-400 uppercase tracking-wider mb-1">OCR Extracted</span>
          <p className="text-slate-800 break-words font-mono">{data.extractedValue || <span className="text-slate-400 italic">Empty</span>}</p>
        </div>
        <div className={`p-2 rounded border ${data.match ? 'bg-emerald-50/50 border-emerald-100' : 'bg-rose-50/50 border-rose-100'}`}>
          <span className="block text-xs text-slate-400 uppercase tracking-wider mb-1">User Provided</span>
          <p className={`${statusColor} break-words font-medium`}>{data.providedValue}</p>
        </div>
      </div>
      
      {data.remarks && (
        <p className="text-xs text-slate-500 mt-2 italic">Note: {data.remarks}</p>
      )}
    </div>
  );
};

const ResultsView: React.FC<ResultsViewProps> = ({ result, onReset }) => {
  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-100">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Verification Report</h2>
            <p className="text-slate-500 text-sm mt-1">{result.summary}</p>
          </div>
          <div className="flex items-center gap-4">
             <div className="text-right">
                <span className="block text-xs text-slate-400 uppercase tracking-wider">Overall Confidence</span>
                <span className={`text-3xl font-bold ${result.isAuthenticLikely ? 'text-emerald-600' : 'text-amber-600'}`}>
                  {formatConfidence(result.overallConfidence)}
                </span>
             </div>
             <div className={`h-12 w-12 rounded-full flex items-center justify-center ${result.isAuthenticLikely ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>
                {result.isAuthenticLikely ? (
                   <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                   </svg>
                ) : (
                   <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                )}
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <FieldResult label="Full Name" data={result.fields.fullName} />
          <FieldResult label="Date of Birth" data={result.fields.dateOfBirth} />
          <FieldResult label="ID Number" data={result.fields.idNumber} />
          <FieldResult label="Address" data={result.fields.address} />
        </div>

        <div className="mt-8 flex justify-center">
          <button
            onClick={onReset}
            className="px-6 py-2.5 bg-slate-800 text-white rounded-lg hover:bg-slate-900 transition-colors shadow-lg hover:shadow-xl flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Verify Another Document
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultsView;