import React from 'react';
import { MailX, RotateCcw } from 'lucide-react';

interface EmptyStateProps {
  title?: string;
  description?: string;
  onReset?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No Email Records Found',
  description = 'No email records matched your current filters or search query.',
  onReset,
}) => {
  return (
    <div className="my-8 rounded-2xl border border-slate-800/80 bg-slate-900/60 p-10 backdrop-blur-xl text-center shadow-xl shadow-black/20">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
        <MailX className="h-7 w-7" />
      </div>
      <h3 className="mt-4 text-base font-bold text-white">{title}</h3>
      <p className="mt-1 text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
        {description}
      </p>
      {onReset && (
        <button
          onClick={onReset}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-800 hover:bg-slate-700 px-4 py-2 text-xs font-semibold text-slate-200 transition-colors"
        >
          <RotateCcw className="h-3.5 w-3.5 text-slate-400" />
          <span>Reset All Search Filters</span>
        </button>
      )}
    </div>
  );
};
