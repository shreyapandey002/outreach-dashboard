import { useCallback, useEffect, useMemo, useState } from 'react';
import { getEmails } from '../services/api';
import { EmailFilters, EmailRecord } from '../types/email';

export function useEmails(initialFilters: EmailFilters = {}) {
  const [filters, setFilters] = useState<EmailFilters>(initialFilters);
  const [emails, setEmails] = useState<EmailRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchEmailsData = useCallback(async (currentFilters: EmailFilters) => {
    setLoading(true);
    setError(null);
    try {
      const res = await getEmails(currentFilters);
      if (res.success && Array.isArray(res.data)) {
        setEmails(res.data);
        setLastUpdated(new Date());
      } else {
        throw new Error(res.error || 'Failed to load email list');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'An error occurred fetching emails';
      setError(msg);
      // Keep empty array on error so UI presents clean error or empty state
      setEmails([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEmailsData(filters);
  }, [filters, fetchEmailsData]);

  // Client-side instant filter enhancement
  const filteredEmails = useMemo(() => {
    return emails.filter((item) => {
      // Recipient check
      const recipient = (item.recipient || item.recipient_email || '').toLowerCase();
      const subject = (item.subject || '').toLowerCase();
      const campaign = (item.campaign_id || '').toLowerCase();
      const status = (item.status || '').toLowerCase();

      if (filters.search && filters.search.trim()) {
        const query = filters.search.trim().toLowerCase();
        const matchesQuery = recipient.includes(query) || subject.includes(query);
        if (!matchesQuery) return false;
      }

      if (filters.recipient_email && filters.recipient_email.trim()) {
        const query = filters.recipient_email.trim().toLowerCase();
        if (!recipient.includes(query)) return false;
      }

      if (filters.status && filters.status !== 'all') {
        const targetStatus = filters.status.trim().toLowerCase();
        if (status !== targetStatus) return false;
      }

      if (filters.campaign_id && filters.campaign_id.trim()) {
        const targetCampaign = filters.campaign_id.trim().toLowerCase();
        if (!campaign.includes(targetCampaign)) return false;
      }

      return true;
    });
  }, [emails, filters]);

  const updateFilters = useCallback((newFilters: Partial<EmailFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters({
      search: '',
      recipient_email: '',
      subject: '',
      status: 'all',
      campaign_id: '',
      limit: 100,
      offset: 0,
    });
  }, []);

  return {
    emails: filteredEmails,
    rawEmails: emails,
    totalCount: filteredEmails.length,
    loading,
    error,
    lastUpdated,
    filters,
    setFilters: updateFilters,
    resetFilters,
    refresh: () => fetchEmailsData(filters),
  };
}
