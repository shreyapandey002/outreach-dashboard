export interface AnalyticsSummary {
  total_emails: number;
  queued: number;
  processed: number;
  delivered: number;
  opened: number;
  clicked: number;
  bounced: number;
  deferred: number;
  dropped: number;
  spam_report: number;
  unsubscribed: number;
  open_rate: number;
  click_rate: number;
  bounce_rate: number;
  total_opens: number;
  total_clicks: number;
}

export interface AnalyticsResponse {
  success: boolean;
  summary: AnalyticsSummary;
  error?: string;
}
