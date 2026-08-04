import React, { useState, useCallback } from 'react';
import { useAnalytics } from '../hooks/useAnalytics';
import { useEmails } from '../hooks/useEmails';
import { Header } from '../components/Header';
import { AnalyticsCards } from '../components/AnalyticsCards';
import { PieChartCard } from '../components/PieChartCard';
import { BarChartCard } from '../components/BarChartCard';
import { RateComparisonCard } from '../components/RateComparisonCard';
import { SearchBar } from '../components/SearchBar';
import { EmailTable } from '../components/EmailTable';
import { LoadingSkeleton } from '../components/LoadingSkeleton';
import { ErrorState } from '../components/ErrorState';
import { EmptyState } from '../components/EmptyState';

export const Dashboard: React.FC = () => {
  const [autoRefreshEnabled, setAutoRefreshEnabled] = useState<boolean>(true);

  const {
    summary,
    loading: analyticsLoading,
    error: analyticsError,
    lastUpdated: analyticsUpdated,
    refresh: refreshAnalytics,
  } = useAnalytics();

  const {
    emails,
    loading: emailsLoading,
    error: emailsError,
    filters,
    setFilters,
    resetFilters,
    refresh: refreshEmails,
  } = useEmails();

  // Combined refresh trigger
  const handleRefreshAll = useCallback(() => {
    refreshAnalytics();
    refreshEmails();
  }, [refreshAnalytics, refreshEmails]);

  const isInitialLoading = analyticsLoading && !summary;
  const isRefreshing = analyticsLoading || emailsLoading;
  const lastUpdatedTime = analyticsUpdated;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Background ambient glow effects */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-indigo-600/10 blur-[120px]" />
        <div className="absolute top-1/3 -right-40 h-[500px] w-[500px] rounded-full bg-purple-600/10 blur-[120px]" />
        <div className="absolute -bottom-40 left-1/3 h-[500px] w-[500px] rounded-full bg-emerald-600/05 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Header Section */}
        <Header
          onRefresh={handleRefreshAll}
          isRefreshing={isRefreshing}
          lastUpdated={lastUpdatedTime}
          autoRefreshEnabled={autoRefreshEnabled}
          setAutoRefreshEnabled={setAutoRefreshEnabled}
        />

        {isInitialLoading ? (
          <LoadingSkeleton />
        ) : (
          <>
            {/* Analytics Summary Error State */}
            {analyticsError && (
              <ErrorState
                title="Analytics Endpoint Error"
                message={analyticsError}
                onRetry={refreshAnalytics}
              />
            )}

            {/* KPI Cards Section */}
            <AnalyticsCards summary={summary} />

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <PieChartCard summary={summary} />
              <BarChartCard summary={summary} />
              <RateComparisonCard summary={summary} />
            </div>

            {/* Emails Section Title */}
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-white tracking-tight">
                  Campaign Email Records
                </h2>
                <p className="text-xs text-slate-400">
                  Search, filter, and inspect granular delivery and interaction events
                </p>
              </div>
            </div>

            {/* Search & Filter Bar */}
            <SearchBar
              filters={filters}
              onFilterChange={setFilters}
              onReset={resetFilters}
              totalResults={emails.length}
              loading={emailsLoading}
            />

            {/* Email List Error State */}
            {emailsError && (
              <ErrorState
                title="Email Endpoint Error"
                message={emailsError}
                onRetry={refreshEmails}
              />
            )}

            {/* Email Table or Empty State */}
            {!emailsError && emails.length > 0 ? (
              <EmailTable emails={emails} loading={emailsLoading} />
            ) : !emailsError && !emailsLoading ? (
              <EmptyState onReset={resetFilters} />
            ) : null}
          </>
        )}
      </div>
    </div>
  );
};
