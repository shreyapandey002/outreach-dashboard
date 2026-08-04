import React from 'react';
import {
  Mail,
  CheckCircle2,
  MailOpen,
  MousePointerClick,
  AlertTriangle,
  TrendingUp,
  Zap,
  XCircle,
} from 'lucide-react';
import { MetricCard } from './MetricCard';
import { AnalyticsSummary } from '../types/analytics';
import { formatNumber, formatPercentage } from '../utils/formatters';

interface AnalyticsCardsProps {
  summary: AnalyticsSummary | null;
}

export const AnalyticsCards: React.FC<AnalyticsCardsProps> = ({ summary }) => {
  const totalEmails = summary?.total_emails ?? 0;
  const delivered = summary?.delivered ?? 0;
  const opened = summary?.opened ?? summary?.total_opens ?? 0;
  const clicked = summary?.clicked ?? summary?.total_clicks ?? 0;
  const bounced = summary?.bounced ?? 0;
  const openRate = summary?.open_rate ?? 0;
  const clickRate = summary?.click_rate ?? 0;
  const bounceRate = summary?.bounce_rate ?? 0;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {/* 1. Total Emails */}
      <MetricCard
        title="Total Emails"
        value={formatNumber(totalEmails)}
        description="Total emails dispatched across campaigns"
        icon={Mail}
        iconBg="bg-slate-800/80"
        iconColor="text-slate-200"
        gradientBorder="hover:border-slate-600"
        badgeText="Dispatched"
        badgeType="neutral"
      />

      {/* 2. Delivered */}
      <MetricCard
        title="Delivered"
        value={formatNumber(delivered)}
        description="Successfully accepted by recipient servers"
        icon={CheckCircle2}
        iconBg="bg-emerald-500/10"
        iconColor="text-emerald-400"
        gradientBorder="hover:border-emerald-500/50"
        badgeText={totalEmails > 0 ? `${Math.round((delivered / totalEmails) * 100)}% delivery` : '0%'}
        badgeType="success"
      />

      {/* 3. Opened */}
      <MetricCard
        title="Opened"
        value={formatNumber(opened)}
        description="Emails opened by prospects"
        icon={MailOpen}
        iconBg="bg-purple-500/10"
        iconColor="text-purple-400"
        gradientBorder="hover:border-purple-500/50"
        badgeText={`Total opens: ${summary?.total_opens ?? opened}`}
        badgeType="purple"
      />

      {/* 4. Clicked */}
      <MetricCard
        title="Clicked"
        value={formatNumber(clicked)}
        description="Emails with link interactions"
        icon={MousePointerClick}
        iconBg="bg-indigo-500/10"
        iconColor="text-indigo-400"
        gradientBorder="hover:border-indigo-500/50"
        badgeText={`Total clicks: ${summary?.total_clicks ?? clicked}`}
        badgeType="indigo"
      />

      {/* 5. Bounced */}
      <MetricCard
        title="Bounced"
        value={formatNumber(bounced)}
        description="Failed deliveries due to hard/soft bounces"
        icon={XCircle}
        iconBg="bg-red-500/10"
        iconColor="text-red-400"
        gradientBorder="hover:border-red-500/50"
        badgeText={bounced > 0 ? 'Action Needed' : 'Zero Bounces'}
        badgeType={bounced > 0 ? 'warning' : 'success'}
      />

      {/* 6. Open Rate */}
      <MetricCard
        title="Open Rate"
        value={formatPercentage(openRate)}
        description="Ratio of opened emails to delivered emails"
        icon={TrendingUp}
        iconBg="bg-purple-500/10"
        iconColor="text-purple-400"
        gradientBorder="hover:border-purple-500/50"
        badgeText="Engagement"
        badgeType="purple"
      />

      {/* 7. Click Rate */}
      <MetricCard
        title="Click Rate"
        value={formatPercentage(clickRate)}
        description="Ratio of clicks to total delivered emails"
        icon={Zap}
        iconBg="bg-indigo-500/10"
        iconColor="text-indigo-400"
        gradientBorder="hover:border-indigo-500/50"
        badgeText="Conversion"
        badgeType="indigo"
      />

      {/* 8. Bounce Rate */}
      <MetricCard
        title="Bounce Rate"
        value={formatPercentage(bounceRate)}
        description="Percentage of undelivered bounce events"
        icon={AlertTriangle}
        iconBg="bg-amber-500/10"
        iconColor="text-amber-400"
        gradientBorder="hover:border-amber-500/50"
        badgeText={bounceRate < 5 ? 'Healthy' : 'High Bounce'}
        badgeType={bounceRate < 5 ? 'success' : 'warning'}
      />
    </div>
  );
};
