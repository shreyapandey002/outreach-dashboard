import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { PieChart as PieChartIcon, Info } from 'lucide-react';
import { AnalyticsSummary } from '../types/analytics';
import { statusColorMap } from '../utils/statusColors';

interface PieChartCardProps {
  summary: AnalyticsSummary | null;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: number;
    payload: {
      name: string;
      value: number;
      color: string;
    };
  }>;
}

const CustomTooltip: React.FC<CustomTooltipProps> = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const item = payload[0];
    return (
      <div className="rounded-xl border border-slate-700 bg-slate-900/95 p-3 shadow-2xl backdrop-blur-md">
        <div className="flex items-center gap-2">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: item.payload.color }}
          />
          <span className="text-xs font-semibold text-slate-200 capitalize">
            {item.name}
          </span>
        </div>
        <div className="mt-1.5 text-sm font-bold text-white">
          {item.value} <span className="text-xs font-normal text-slate-400">emails</span>
        </div>
      </div>
    );
  }
  return null;
};

export const PieChartCard: React.FC<PieChartCardProps> = ({ summary }) => {
  const chartData = [
    { name: 'Queued', value: summary?.queued ?? 0, color: statusColorMap.queued.hex },
    { name: 'Processed', value: summary?.processed ?? 0, color: statusColorMap.processed.hex },
    { name: 'Delivered', value: summary?.delivered ?? 0, color: statusColorMap.delivered.hex },
    { name: 'Opened', value: summary?.opened ?? 0, color: statusColorMap.opened.hex },
    { name: 'Clicked', value: summary?.clicked ?? 0, color: statusColorMap.clicked.hex },
    { name: 'Bounced', value: summary?.bounced ?? 0, color: statusColorMap.bounced.hex },
    { name: 'Dropped', value: summary?.dropped ?? 0, color: statusColorMap.dropped.hex },
    { name: 'Deferred', value: summary?.deferred ?? 0, color: statusColorMap.deferred.hex },
    { name: 'Spam Report', value: summary?.spam_report ?? 0, color: statusColorMap.spam_report.hex },
    { name: 'Unsubscribed', value: summary?.unsubscribed ?? 0, color: statusColorMap.unsubscribed.hex },
  ].filter((item) => item.value > 0);

  // If no detailed status counts exist but total_emails > 0, provide non-zero fallbacks or empty indicator
  const hasData = chartData.length > 0;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5 backdrop-blur-xl transition-all duration-300 hover:border-slate-700/80">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800/60">
        <div>
          <div className="flex items-center gap-2">
            <PieChartIcon className="h-4 w-4 text-purple-400" />
            <h3 className="text-base font-bold text-white">
              Email Status Distribution
            </h3>
          </div>
          <p className="mt-0.5 text-xs text-slate-400">
            Breakdown of email lifecycle states
          </p>
        </div>
        <span className="rounded-full bg-slate-800 px-2.5 py-1 text-[11px] font-medium text-slate-300">
          {summary?.total_emails ?? 0} Total Events
        </span>
      </div>

      <div className="mt-4 h-64 w-full">
        {hasData ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
                dataKey="value"
                stroke="none"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend
                verticalAlign="bottom"
                height={36}
                formatter={(value: string) => (
                  <span className="text-xs text-slate-300 font-medium">{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-full flex-col items-center justify-center text-center p-4">
            <Info className="h-8 w-8 text-slate-600 mb-2" />
            <p className="text-sm font-medium text-slate-400">No status distribution data</p>
            <p className="text-xs text-slate-500 mt-1">Status events will appear here as emails process</p>
          </div>
        )}
      </div>
    </div>
  );
};
