import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { BarChart3 } from 'lucide-react';
import { AnalyticsSummary } from '../types/analytics';
import { formatNumber } from '../utils/formatters';

interface BarChartCardProps {
  summary: AnalyticsSummary | null;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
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
          <span className="text-xs font-semibold text-slate-200">
            {item.payload.name}
          </span>
        </div>
        <div className="mt-1.5 text-base font-bold text-white">
          {formatNumber(item.value)}{' '}
          <span className="text-xs font-normal text-slate-400">emails</span>
        </div>
      </div>
    );
  }
  return null;
};

export const BarChartCard: React.FC<BarChartCardProps> = ({ summary }) => {
  const chartData = [
    {
      name: 'Delivered',
      value: summary?.delivered ?? 0,
      color: '#10B981', // Emerald
    },
    {
      name: 'Opened',
      value: summary?.opened ?? summary?.total_opens ?? 0,
      color: '#A855F7', // Purple
    },
    {
      name: 'Clicked',
      value: summary?.clicked ?? summary?.total_clicks ?? 0,
      color: '#6366F1', // Indigo
    },
    {
      name: 'Bounced',
      value: summary?.bounced ?? 0,
      color: '#EF4444', // Red
    },
  ];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5 backdrop-blur-xl transition-all duration-300 hover:border-slate-700/80">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800/60">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-emerald-400" />
            <h3 className="text-base font-bold text-white">Engagement Volume</h3>
          </div>
          <p className="mt-0.5 text-xs text-slate-400">
            Delivered, Opened, Clicked & Bounced counts
          </p>
        </div>
        <span className="rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 text-[11px] font-semibold text-emerald-400">
          Core Metrics
        </span>
      </div>

      <div className="mt-4 h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 15, right: 10, left: -20, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#334155"
              vertical={false}
              opacity={0.4}
            />
            <XAxis
              dataKey="name"
              stroke="#94A3B8"
              fontSize={12}
              tickLine={false}
              axisLine={{ stroke: '#334155' }}
            />
            <YAxis
              stroke="#94A3B8"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              tickFormatter={(val) => `${val}`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255, 255, 255, 0.03)' }} />
            <Bar dataKey="value" radius={[8, 8, 0, 0]} maxBarSize={50}>
              {chartData.map((entry, index) => (
                <Cell key={`bar-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
