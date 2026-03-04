
import React from 'react';
import { QUICK_ACTIONS } from '../constants';
import { WorkflowType } from '../types';

interface QuickActionsProps {
  onAction: (type: WorkflowType) => void;
  disabled: boolean;
}

const QuickActions: React.FC<QuickActionsProps> = ({ onAction, disabled }) => {
  return (
    <div className="flex flex-wrap gap-2 mb-6 animate-fade-in delay-500">
      {QUICK_ACTIONS.map((action) => (
        <button
          key={action.id}
          disabled={disabled}
          onClick={() => onAction(action.id as WorkflowType)}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-700 hover:border-[#2c3e2d] hover:text-[#2c3e2d] hover:bg-[#2c3e2d]/5 transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span>{action.icon}</span>
          {action.label}
        </button>
      ))}
    </div>
  );
};

export default QuickActions;
