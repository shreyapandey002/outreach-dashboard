import { useCallback, useEffect, useState } from 'react';
import { getAnalytics } from '../services/api';
import { AnalyticsSummary } from '../types/analytics';

export function useAnalytics() {
  const [data, setData] = useState<AnalyticsSummary | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchAnalyticsData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getAnalytics();
      if (res.success && res.summary) {
        setData(res.summary);
        setLastUpdated(new Date());
      } else {
        throw new Error(res.error || 'Failed to load analytics summary');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'An error occurred fetching analytics';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAnalyticsData();
  }, [fetchAnalyticsData]);

  return {
    summary: data,
    loading,
    error,
    lastUpdated,
    refresh: fetchAnalyticsData,
  };
}
