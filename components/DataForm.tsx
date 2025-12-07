import React from 'react';
import { ExtractedFields } from '../types';

interface DataFormProps {
  data: ExtractedFields;
  onChange: (data: ExtractedFields) => void;
  onSubmit: () => void;
  isSubmitting: boolean;
}

const DataForm: React.FC<DataFormProps> = ({ data, onChange, onSubmit, isSubmitting }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    onChange({
      ...data,
      [name]: value,
    });
  };

  // Styles explicitly requested: bg-white, text-black, border #ccc, radius 6px, padding 10px.
  // Tailwind arbitrary values used for precision.
  const inputStyles = "w-full bg-white text-black border border-[#ccc] rounded-[6px] p-[10px] placeholder-gray-600 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all";

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-full flex flex-col">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-800">Extracted Data</h2>
        <p className="text-slate-500 text-sm mt-1">Review and correct any errors below.</p>
      </div>
      
      <div className="space-y-4 flex-grow">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
          <input
            type="text"
            name="fullName"
            value={data.fullName}
            onChange={handleChange}
            className={inputStyles}
            placeholder="John Doe"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Date of Birth</label>
          <input
            type="text"
            name="dateOfBirth"
            value={data.dateOfBirth}
            onChange={handleChange}
            className={inputStyles}
            placeholder="YYYY-MM-DD"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">ID Number</label>
          <input
            type="text"
            name="idNumber"
            value={data.idNumber}
            onChange={handleChange}
            className={inputStyles}
            placeholder="A12345678"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
          <textarea
            name="address"
            value={data.address}
            onChange={handleChange}
            rows={3}
            className={`${inputStyles} resize-none`}
            placeholder="123 Main St, City, Country"
          />
        </div>
      </div>

      <div className="mt-8 pt-4 border-t border-slate-100">
        <button
          onClick={onSubmit}
          disabled={isSubmitting}
          className={`w-full py-3 px-4 rounded-lg text-white font-semibold shadow-md transition-all 
            ${isSubmitting 
              ? 'bg-indigo-400 cursor-not-allowed' 
              : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-lg transform hover:-translate-y-0.5'
            }`}
        >
          {isSubmitting ? 'Verifying...' : 'Verify Data'}
        </button>
      </div>
    </div>
  );
};

export default DataForm;