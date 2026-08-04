import React from 'react';
import { AlertTriangle, RefreshCw, ServerOff } from 'lucide-react';

interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Failed to Load Data',
  message,
  onRetry,
}) => {
  return (
    <div className="my-6 rounded-2xl border border-red-500/30 bg-red-950/20 p-6 backdrop-blur-xl shadow-xl shadow-red-950/20">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-500/10 border border-red-500/20 text-red-400">
            <ServerOff className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-red-200">{title}</h3>
            <p className="mt-1 text-xs text-red-300/80 leading-relaxed max-w-xl font-mono bg-slate-950/50 p-2 rounded-lg border border-red-500/10">
              {message}
            </p>
          </div>
        </div>

        {onRetry && (
          <button
            onClick={onRetry}
            className="inline-flex items-center gap-2 rounded-xl bg-red-600 hover:bg-red-500 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-red-600/20 active:scale-95 transition-all shrink-0"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Retry Request</span>
          </button>
        )}
      </div>
    </div>
  );
};
