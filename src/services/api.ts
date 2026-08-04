import axios from 'axios';
import { AnalyticsResponse } from '../types/analytics';
import { EmailFilters, EmailListResponse } from '../types/email';

const BACKEND_BASE_URL = 'https://sendgrid-webhook-km4x.onrender.com';

const apiClient = axios.create({
  baseURL: BACKEND_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

export const getAnalytics = async (): Promise<AnalyticsResponse> => {
  try {
    const response = await apiClient.get<AnalyticsResponse>('/analytics');
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const message = error.response?.data?.message || error.message || 'Failed to fetch analytics data';
      throw new Error(message);
    }
    throw error;
  }
};

export const getEmails = async (filters: EmailFilters = {}): Promise<EmailListResponse> => {
  try {
    const params: Record<string, string | number> = {};

    if (filters.search && filters.search.trim()) {
      params.search = filters.search.trim();
    }
    if (filters.recipient_email && filters.recipient_email.trim()) {
      params.recipient_email = filters.recipient_email.trim();
    }
    if (filters.status && filters.status !== 'all') {
      params.status = filters.status.trim();
    }
    if (filters.campaign_id && filters.campaign_id.trim()) {
      params.campaign_id = filters.campaign_id.trim();
    }
    if (filters.limit) {
      params.limit = filters.limit;
    }
    if (filters.offset !== undefined) {
      params.offset = filters.offset;
    }

    const response = await apiClient.get<EmailListResponse>('/emails', { params });
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const message =
        error.response?.data?.message ||
        (error.response?.status === 500
          ? 'Backend server error while fetching emails (HTTP 500).'
          : error.message) ||
        'Failed to fetch email records';
      throw new Error(message);
    }
    throw error;
  }
};
