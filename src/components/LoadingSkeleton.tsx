import React from 'react';

export const LoadingSkeleton: React.FC = () => {
  return (
    <div className="space-y-8 animate-pulse">
      {/* Header Skeleton */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pb-6 border-b border-slate-800">
        <div className="space-y-2">
          <div className="h-8 w-64 bg-slate-800/80 rounded-xl" />
          <div className="h-4 w-96 bg-slate-800/50 rounded-lg" />
        </div>
        <div className="flex items-center gap-3">
          <div className="h-9 w-24 bg-slate-800/80 rounded-full" />
          <div className="h-9 w-28 bg-indigo-900/40 rounded-xl" />
        </div>
      </div>

      {/* KPI Cards Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5 backdrop-blur-xl space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="h-3 w-20 bg-slate-800/80 rounded" />
              <div className="h-9 w-9 bg-slate-800/80 rounded-xl" />
            </div>
            <div className="h-8 w-28 bg-slate-800/80 rounded-lg" />
            <div className="h-3 w-36 bg-slate-800/50 rounded" />
          </div>
        ))}
      </div>

      {/* Charts Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5 backdrop-blur-xl space-y-4"
          >
            <div className="h-5 w-40 bg-slate-800/80 rounded" />
            <div className="h-56 w-full bg-slate-800/40 rounded-xl" />
          </div>
        ))}
      </div>

      {/* Table Skeleton */}
      <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5 backdrop-blur-xl space-y-4">
        <div className="h-6 w-48 bg-slate-800/80 rounded" />
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-10 w-full bg-slate-800/40 rounded-xl" />
          ))}
        </div>
      </div>
    </div>
  );
};
