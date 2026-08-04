import React, { useState, useEffect } from 'react';
import { Search, Filter, X, RefreshCw, Mail, Hash, FileText } from 'lucide-react';
import { EmailFilters } from '../types/email';

interface SearchBarProps {
  filters: EmailFilters;
  onFilterChange: (newFilters: Partial<EmailFilters>) => void;
  onReset: () => void;
  totalResults: number;
  loading?: boolean;
}

const STATUS_OPTIONS = [
  { value: 'all', label: 'All Statuses' },
  { value: 'queued', label: 'Queued (Gray)' },
  { value: 'processed', label: 'Processed (Blue)' },
  { value: 'delivered', label: 'Delivered (Green)' },
  { value: 'opened', label: 'Opened (Purple)' },
  { value: 'clicked', label: 'Clicked (Indigo)' },
  { value: 'bounced', label: 'Bounced (Red)' },
  { value: 'dropped', label: 'Dropped (Orange)' },
  { value: 'deferred', label: 'Deferred (Yellow)' },
  { value: 'spam_report', label: 'Spam Report (Pink)' },
  { value: 'unsubscribed', label: 'Unsubscribed (Slate)' },
];

export const SearchBar: React.FC<SearchBarProps> = ({
  filters,
  onFilterChange,
  onReset,
  totalResults,
  loading = false,
}) => {
  const [searchVal, setSearchVal] = useState(filters.search || '');
  const [recipientVal, setRecipientVal] = useState(filters.recipient_email || '');
  const [campaignVal, setCampaignVal] = useState(filters.campaign_id || '');
  const [statusVal, setStatusVal] = useState(filters.status || 'all');

  useEffect(() => {
    setSearchVal(filters.search || '');
    setRecipientVal(filters.recipient_email || '');
    setCampaignVal(filters.campaign_id || '');
    setStatusVal(filters.status || 'all');
  }, [filters]);

  const handleApplyFilters = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    onFilterChange({
      search: searchVal,
      recipient_email: recipientVal,
      campaign_id: campaignVal,
      status: statusVal,
    });
  };

  const handleClearAll = () => {
    setSearchVal('');
    setRecipientVal('');
    setCampaignVal('');
    setStatusVal('all');
    onReset();
  };

  const hasActiveFilters =
    Boolean(searchVal) ||
    Boolean(recipientVal) ||
    Boolean(campaignVal) ||
    (statusVal && statusVal !== 'all');

  return (
    <div className="mb-6 rounded-2xl border border-slate-800/80 bg-slate-900/60 p-4 backdrop-blur-xl transition-all shadow-lg shadow-black/20">
      <form onSubmit={handleApplyFilters} className="flex flex-col gap-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Recipient Email / General Search */}
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <Mail className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Search recipient email..."
              value={recipientVal}
              onChange={(e) => setRecipientVal(e.target.value)}
              className="w-full rounded-xl border border-slate-800 bg-slate-950/80 pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 transition-all"
            />
          </div>

          {/* Subject / Query Search */}
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <FileText className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Search subject line..."
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              className="w-full rounded-xl border border-slate-800 bg-slate-950/80 pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 transition-all"
            />
          </div>

          {/* Campaign Filter */}
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <Hash className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Filter by Campaign ID..."
              value={campaignVal}
              onChange={(e) => setCampaignVal(e.target.value)}
              className="w-full rounded-xl border border-slate-800 bg-slate-950/80 pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 transition-all"
            />
          </div>

          {/* Status Filter */}
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <Filter className="h-4 w-4 text-slate-400" />
            </div>
            <select
              value={statusVal}
              onChange={(e) => {
                setStatusVal(e.target.value);
                onFilterChange({ status: e.target.value });
              }}
              className="w-full appearance-none rounded-xl border border-slate-800 bg-slate-950/80 pl-9 pr-8 py-2 text-xs text-slate-200 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 transition-all cursor-pointer"
            >
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value} className="bg-slate-900 text-slate-200">
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800/60">
          <div className="text-xs font-medium text-slate-400">
            Showing <strong className="text-white">{totalResults}</strong> email records
          </div>

          <div className="flex items-center gap-2">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleClearAll}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-800/60 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
              >
                <X className="h-3.5 w-3.5 text-slate-400" />
                <span>Clear Filters</span>
              </button>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-4 py-1.5 text-xs font-semibold text-white shadow-md shadow-indigo-600/20 active:scale-95 transition-all disabled:opacity-50"
            >
              <Search className="h-3.5 w-3.5" />
              <span>Apply Filters</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
