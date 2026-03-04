
import React from 'react';
import { WorkflowState } from '../types';

interface WorkflowIndicatorProps {
  state: WorkflowState;
  onCancel: () => void;
}

const WorkflowIndicator: React.FC<WorkflowIndicatorProps> = ({ state, onCancel }) => {
  if (!state.type) return null;

  const progress = (state.currentStep / state.totalSteps) * 100;
  const labels: Record<string, string> = {
    RESERVATION: 'Reservation Guide',
    DIETARY: 'Dietary Consultation',
    GIFTING: 'Gifting Concierge',
    CAKE: 'Celebration Guide'
  };

  return (
    <div className="w-full bg-white border-b border-slate-100 px-6 py-3 flex items-center justify-between animate-fade-in">
      <div className="flex flex-col gap-1 flex-1 max-w-md">
        <div className="flex justify-between items-center text-[10px] uppercase tracking-[0.2em] text-[#2c3e2d] font-semibold">
          <span>{labels[state.type]}</span>
          <span>Step {state.currentStep} of {state.totalSteps}</span>
        </div>
        <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-[#2c3e2d] transition-all duration-500 ease-out" 
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
      <button 
        onClick={onCancel}
        className="ml-6 text-[10px] uppercase tracking-widest text-slate-400 hover:text-red-600 transition-colors"
      >
        Cancel
      </button>
    </div>
  );
};

export default WorkflowIndicator;
