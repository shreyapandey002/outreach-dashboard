export type EmailStatus =
  | 'queued'
  | 'processed'
  | 'delivered'
  | 'opened'
  | 'clicked'
  | 'bounced'
  | 'dropped'
  | 'deferred'
  | 'spam_report'
  | 'unsubscribed'
  | string;

export interface EmailRecord {
  id?: string;
  email_id?: string;
  recipient?: string;
  recipient_email?: string;
  subject?: string;
  campaign_id?: string;
  prospect_id?: string;
  status: EmailStatus;
  delivered?: boolean;
  opened?: boolean;
  clicked?: boolean;
  bounce?: boolean;
  bounced?: boolean;
  open_count?: number;
  click_count?: number;
  sent_at?: string | number;
  created_at?: string | number;
  latest_event?: string;
  updated_at?: string | number;
  sg_message_id?: string;
  sendgrid_message_id?: string;
  metadata?: Record<string, unknown>;
}

export interface EmailFilters {
  search?: string;
  recipient_email?: string;
  subject?: string;
  status?: string;
  campaign_id?: string;
  limit?: number;
  offset?: number;
}

export interface EmailListResponse {
  success: boolean;
  count: number;
  data: EmailRecord[];
  error?: string;
}
