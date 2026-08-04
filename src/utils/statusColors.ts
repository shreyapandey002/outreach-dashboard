export interface StatusColorConfig {
  bg: string;
  text: string;
  border: string;
  dot: string;
  hex: string;
  label: string;
}

export const statusColorMap: Record<string, StatusColorConfig> = {
  queued: {
    bg: 'bg-slate-500/10',
    text: 'text-slate-300',
    border: 'border-slate-500/30',
    dot: 'bg-slate-400',
    hex: '#94A3B8',
    label: 'Queued',
  },
  processed: {
    bg: 'bg-blue-500/10',
    text: 'text-blue-400',
    border: 'border-blue-500/30',
    dot: 'bg-blue-400',
    hex: '#3B82F6',
    label: 'Processed',
  },
  delivered: {
    bg: 'bg-emerald-500/10',
    text: 'text-emerald-400',
    border: 'border-emerald-500/30',
    dot: 'bg-emerald-400',
    hex: '#10B981',
    label: 'Delivered',
  },
  opened: {
    bg: 'bg-purple-500/10',
    text: 'text-purple-400',
    border: 'border-purple-500/30',
    dot: 'bg-purple-400',
    hex: '#A855F7',
    label: 'Opened',
  },
  clicked: {
    bg: 'bg-indigo-500/10',
    text: 'text-indigo-400',
    border: 'border-indigo-500/30',
    dot: 'bg-indigo-400',
    hex: '#6366F1',
    label: 'Clicked',
  },
  bounced: {
    bg: 'bg-red-500/10',
    text: 'text-red-400',
    border: 'border-red-500/30',
    dot: 'bg-red-400',
    hex: '#EF4444',
    label: 'Bounced',
  },
  dropped: {
    bg: 'bg-orange-500/10',
    text: 'text-orange-400',
    border: 'border-orange-500/30',
    dot: 'bg-orange-400',
    hex: '#F97316',
    label: 'Dropped',
  },
  deferred: {
    bg: 'bg-amber-500/10',
    text: 'text-amber-400',
    border: 'border-amber-500/30',
    dot: 'bg-amber-400',
    hex: '#EAB308',
    label: 'Deferred',
  },
  spam_report: {
    bg: 'bg-pink-500/10',
    text: 'text-pink-400',
    border: 'border-pink-500/30',
    dot: 'bg-pink-400',
    hex: '#EC4899',
    label: 'Spam Report',
  },
  spam: {
    bg: 'bg-pink-500/10',
    text: 'text-pink-400',
    border: 'border-pink-500/30',
    dot: 'bg-pink-400',
    hex: '#EC4899',
    label: 'Spam Report',
  },
  unsubscribed: {
    bg: 'bg-slate-600/10',
    text: 'text-slate-400',
    border: 'border-slate-600/30',
    dot: 'bg-slate-500',
    hex: '#64748B',
    label: 'Unsubscribed',
  },
};

export function getStatusConfig(status?: string): StatusColorConfig {
  if (!status) {
    return statusColorMap.queued;
  }
  const normalized = status.toLowerCase().trim().replace('-', '_');
  return (
    statusColorMap[normalized] || {
      bg: 'bg-slate-500/10',
      text: 'text-slate-300',
      border: 'border-slate-500/30',
      dot: 'bg-slate-400',
      hex: '#94A3B8',
      label: status,
    }
  );
}
