import React from 'react';
import { FileText } from 'lucide-react';

interface AnalysisCardProps {
  summary: string;
}

const AnalysisCard: React.FC<AnalysisCardProps> = ({ summary }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 h-full">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 bg-blue-50 rounded-lg">
          <FileText className="w-5 h-5 text-blue-600" />
        </div>
        <h3 className="text-lg font-semibold text-slate-700">AI Summary</h3>
      </div>
      <p className="text-slate-600 leading-relaxed text-sm md:text-base">
        {summary}
      </p>
    </div>
  );
};

export default AnalysisCard;
