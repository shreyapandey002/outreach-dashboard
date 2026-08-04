import React, { useEffect, useState } from 'react';
import { RefreshCw, Radio, Zap, Clock, Pause, Play } from 'lucide-react';
import { formatDate } from '../utils/formatters';

interface HeaderProps {
  onRefresh: () => void;
  isRefreshing: boolean;
  lastUpdated: Date | null;
  autoRefreshEnabled: boolean;
  setAutoRefreshEnabled: (enabled: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onRefresh,
  isRefreshing,
  lastUpdated,
  autoRefreshEnabled,
  setAutoRefreshEnabled,
}) => {
  const [countdown, setCountdown] = useState<number>(30);

  useEffect(() => {
    if (!autoRefreshEnabled) return;

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          onRefresh();
          return 30;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [autoRefreshEnabled, onRefresh]);

  const handleManualRefresh = () => {
    setCountdown(30);
    onRefresh();
  };

  return (
    <header className="relative z-10 mb-8 border-b border-slate-800/80 bg-slate-950/80 pb-6 backdrop-blur-xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Left Title & Subtitle */}
        <div>
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 p-0.5 shadow-lg shadow-indigo-500/20">
              <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-slate-950">
                <Zap className="h-4 w-4 text-indigo-400" />
              </div>
            </div>
            <h1 className="bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-2xl font-bold tracking-tight text-transparent sm:text-3xl">
              Outreach Email Analytics
            </h1>
          </div>
          <p className="mt-1.5 text-sm text-slate-400 font-normal">
            Monitor campaign performance and email engagement in real time.
          </p>
        </div>

        {/* Right Actions: Auto refresh timer, Last updated, Refresh button */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Live Status Indicator */}
          <div className="flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/90 px-3 py-1.5 text-xs text-slate-300 shadow-inner">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
            </span>
            <span className="font-medium text-slate-200">Live</span>

            <button
              onClick={() => setAutoRefreshEnabled(!autoRefreshEnabled)}
              className="ml-1.5 flex items-center gap-1 rounded bg-slate-800/80 px-1.5 py-0.5 text-[10px] font-semibold text-slate-400 hover:bg-slate-700 hover:text-slate-200 transition-colors"
              title={autoRefreshEnabled ? 'Pause 30s Auto Refresh' : 'Resume 30s Auto Refresh'}
            >
              {autoRefreshEnabled ? (
                <>
                  <Pause className="h-3 w-3 text-emerald-400" />
                  <span>{countdown}s</span>
                </>
              ) : (
                <>
                  <Play className="h-3 w-3 text-slate-400" />
                  <span>Paused</span>
                </>
              )}
            </button>
          </div>

          {/* Last Updated Timestamp */}
          {lastUpdated && (
            <div className="hidden md:flex items-center gap-1.5 text-xs text-slate-400">
              <Clock className="h-3.5 w-3.5 text-slate-500" />
              <span>
                Updated <strong className="font-medium text-slate-300">{formatDate(lastUpdated.toISOString())}</strong>
              </span>
            </div>
          )}

          {/* Manual Refresh Button */}
          <button
            onClick={handleManualRefresh}
            disabled={isRefreshing}
            className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 hover:brightness-110 active:scale-[0.98] transition-all disabled:opacity-60"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 transition-transform duration-500 ${
                isRefreshing ? 'animate-spin' : 'group-hover:rotate-180'
              }`}
            />
            <span>{isRefreshing ? 'Refreshing…' : 'Refresh'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
