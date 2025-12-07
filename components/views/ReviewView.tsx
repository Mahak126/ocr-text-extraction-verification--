import React from 'react';
import DataForm from '../DataForm';
import LoadingOverlay from '../LoadingOverlay';
import { DocumentData, ExtractedFields, AppStatus } from '../../types';

interface ReviewViewProps {
  status: AppStatus;
  document: DocumentData;
  fields: ExtractedFields;
  onFieldsChange: (fields: ExtractedFields) => void;
  onVerify: () => void;
}

const ReviewView: React.FC<ReviewViewProps> = ({ 
  status, 
  document, 
  fields, 
  onFieldsChange, 
  onVerify 
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-[calc(100vh-140px)]">
      {/* Left: Image Preview */}
      <div className="bg-slate-200 rounded-xl overflow-hidden border border-slate-300 relative group h-full">
        <div className="absolute top-4 left-4 bg-black/50 text-white px-3 py-1 rounded-full text-xs backdrop-blur-sm z-10">
          Source Document
        </div>
        {document.previewUrl && (
          <img 
            src={document.previewUrl} 
            alt="Document Preview" 
            className="w-full h-full object-contain"
          />
        )}
        {/* Image Loading State */}
        {status === AppStatus.EXTRACTING && <LoadingOverlay message="Extracting text with OCR..." />}
      </div>

      {/* Right: Form */}
      <div className="relative h-full">
        <DataForm 
          data={fields} 
          onChange={onFieldsChange} 
          onSubmit={onVerify}
          isSubmitting={status === AppStatus.VERIFYING} 
        />
        {status === AppStatus.VERIFYING && <LoadingOverlay message="Verifying data consistency..." />}
      </div>
    </div>
  );
};

export default ReviewView;