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
import { Activity } from 'lucide-react';
import { AnalyticsSummary } from '../types/analytics';
import { formatPercentage } from '../utils/formatters';

interface RateComparisonCardProps {
  summary: AnalyticsSummary | null;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    value: number;
    payload: {
      name: string;
      value: number;
      displayValue: string;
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
          {item.payload.displayValue}
        </div>
      </div>
    );
  }
  return null;
};

export const RateComparisonCard: React.FC<RateComparisonCardProps> = ({ summary }) => {
  const openRate = summary?.open_rate ?? 0;
  const clickRate = summary?.click_rate ?? 0;
  const bounceRate = summary?.bounce_rate ?? 0;

  // Normalize rates to numeric values for chart length comparison
  const normalize = (rate: number) => {
    if (rate > 0 && rate <= 1) return rate * 100;
    return rate;
  };

  const chartData = [
    {
      name: 'Open Rate',
      value: Math.min(normalize(openRate), 100),
      displayValue: formatPercentage(openRate),
      color: '#A855F7', // Purple
    },
    {
      name: 'Click Rate',
      value: Math.min(normalize(clickRate), 100),
      displayValue: formatPercentage(clickRate),
      color: '#6366F1', // Indigo
    },
    {
      name: 'Bounce Rate',
      value: Math.min(normalize(bounceRate), 100),
      displayValue: formatPercentage(bounceRate),
      color: '#EF4444', // Red
    },
  ];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5 backdrop-blur-xl transition-all duration-300 hover:border-slate-700/80">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800/60">
        <div>
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-indigo-400" />
            <h3 className="text-base font-bold text-white">Rate Comparison</h3>
          </div>
          <p className="mt-0.5 text-xs text-slate-400">
            Percentage comparison of Open, Click, and Bounce rates
          </p>
        </div>
        <span className="rounded-full bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 text-[11px] font-semibold text-indigo-400">
          Conversion Efficiency
        </span>
      </div>

      <div className="mt-4 h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            layout="vertical"
            data={chartData}
            margin={{ top: 10, right: 30, left: 20, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#334155"
              horizontal={false}
              opacity={0.4}
            />
            <XAxis
              type="number"
              domain={[0, 100]}
              stroke="#94A3B8"
              fontSize={11}
              tickFormatter={(val) => `${val}%`}
              tickLine={false}
              axisLine={{ stroke: '#334155' }}
            />
            <YAxis
              type="category"
              dataKey="name"
              stroke="#CBD5E1"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              width={85}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255, 255, 255, 0.03)' }} />
            <Bar dataKey="value" radius={[0, 8, 8, 0]} barSize={24}>
              {chartData.map((entry, index) => (
                <Cell key={`rate-cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
