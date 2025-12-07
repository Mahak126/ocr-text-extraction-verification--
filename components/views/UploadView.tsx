import React from 'react';
import FileUpload from '../FileUpload';
import { DocumentData } from '../../types';

interface UploadViewProps {
  onFileSelect: (data: DocumentData) => void;
}

const UploadView: React.FC<UploadViewProps> = ({ onFileSelect }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] animate-fade-in">
      <div className="text-center mb-8 max-w-lg">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Document Verification made Simple</h2>
        <p className="text-slate-600">
          Upload an ID card, Passport, or Invoice. Our AI will extract the data and verify it instantly.
        </p>
      </div>
      
      <FileUpload onFileSelect={onFileSelect} />
      
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl text-center">
         <div className="p-4 rounded-lg bg-white border border-slate-100 shadow-sm">
            <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">1</div>
            <h3 className="font-semibold mb-1">Upload</h3>
            <p className="text-sm text-slate-500">Drag & drop your scanned document image.</p>
         </div>
         <div className="p-4 rounded-lg bg-white border border-slate-100 shadow-sm">
            <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-3">2</div>
            <h3 className="font-semibold mb-1">Review</h3>
            <p className="text-sm text-slate-500">Edit extracted text to ensure accuracy.</p>
         </div>
         <div className="p-4 rounded-lg bg-white border border-slate-100 shadow-sm">
            <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3">3</div>
            <h3 className="font-semibold mb-1">Verify</h3>
            <p className="text-sm text-slate-500">Get instant validation and confidence scores.</p>
         </div>
      </div>
    </div>
  );
};

export default UploadView;