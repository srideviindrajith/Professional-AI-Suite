import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  Legend,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { revenueData, customerSegmentData, predictionData, performanceMetrics } from '../data/mockData';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card rounded-lg p-3 border border-accent-500/20">
        <p className="text-sm font-medium text-white mb-1">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-xs" style={{ color: entry.color }}>
            {entry.name}: {typeof entry.value === 'number'
              ? (entry.value >= 1000000 ? `₹${(entry.value / 1000000).toFixed(2)}M` : entry.value.toLocaleString())
              : entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export const RevenueChart: React.FC = () => (
  <div className="glass-card rounded-2xl p-6">
    <div className="flex items-center justify-between mb-6">
      <div>
        <h3 className="text-lg font-semibold text-white">Revenue Analytics</h3>
        <p className="text-xs text-dark-400 mt-1">Monthly revenue vs target</p>
      </div>
      <div className="flex gap-4 text-xs">
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-accent-500" />
          <span className="text-dark-300">Revenue</span>
        </span>
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-dark-500" />
          <span className="text-dark-300">Target</span>
        </span>
      </div>
    </div>
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={revenueData}>
          <defs>
            <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.1)" />
          <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${(value / 1000000).toFixed(0)}M`} />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="revenue" stroke="#0ea5e9" strokeWidth={2} fill="url(#revenueGradient)" name="Revenue" />
          <Line type="monotone" dataKey="target" stroke="#475569" strokeWidth={2} strokeDasharray="5 5" dot={false} name="Target" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </div>
);

export const CustomerSegmentChart: React.FC = () => {
  const COLORS = ['#0ea5e9', '#3b82f6', '#6366f1', '#8b5cf6'];

  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-white">Customer Segments</h3>
        <p className="text-xs text-dark-400 mt-1">Distribution by segment</p>
      </div>
      <div className="h-72 flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={customerSegmentData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={3}
              dataKey="value"
            >
              {customerSegmentData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              content={({ payload }) => {
                if (payload && payload[0]) {
                  return (
                    <div className="glass-card rounded-lg p-3 border border-accent-500/20">
                      <p className="text-sm font-medium text-white">{payload[0].name}</p>
                      <p className="text-xs text-accent-400">{payload[0].value.toLocaleString()} ({payload[0].payload.percentage}%)</p>
                    </div>
                  );
                }
                return null;
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-2 gap-3 mt-4">
        {customerSegmentData.map((item, index) => (
          <div key={index} className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }} />
            <span className="text-xs text-dark-300">{item.name}</span>
            <span className="text-xs font-medium text-white ml-auto">{item.percentage}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const PredictionChart: React.FC = () => (
  <div className="glass-card rounded-2xl p-6">
    <div className="flex items-center justify-between mb-6">
      <div>
        <h3 className="text-lg font-semibold text-white">AI Predictions</h3>
        <p className="text-xs text-dark-400 mt-1">Predicted vs actual performance</p>
      </div>
      <div className="px-3 py-1 rounded-lg bg-accent-500/10 border border-accent-500/20">
        <span className="text-xs text-accent-400">94.2% Accuracy</span>
      </div>
    </div>
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={predictionData}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.1)" />
          <XAxis dataKey="week" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} domain={[85, 100]} />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            formatter={(value) => <span className="text-xs text-dark-300">{value}</span>}
            iconType="circle"
          />
          <Line type="monotone" dataKey="predicted" stroke="#0ea5e9" strokeWidth={2} dot={{ fill: '#0ea5e9', strokeWidth: 0, r: 4 }} name="Predicted" />
          <Line type="monotone" dataKey="actual" stroke="#22c55e" strokeWidth={2} dot={{ fill: '#22c55e', strokeWidth: 0, r: 4 }} name="Actual" strokeDasharray="5 5" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  </div>
);

export const PerformanceChart: React.FC = () => (
  <div className="glass-card rounded-2xl p-6">
    <div className="mb-6">
      <h3 className="text-lg font-semibold text-white">Performance Metrics</h3>
      <p className="text-xs text-dark-400 mt-1">Current performance vs target</p>
    </div>
    <div className="space-y-4">
      {performanceMetrics.map((item, index) => {
        const progress = (item.current / item.target) * 100;
        const isGood = item.metric === 'Model Accuracy' || item.metric === 'Throughput'
          ? item.current >= item.previous
          : item.current <= item.previous;

        return (
          <div key={index}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-dark-300">{item.metric}</span>
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-white">
                  {item.current}{item.unit ? ` ${item.unit}` : '%'}
                </span>
                <span className={`text-xs px-2 py-0.5 rounded ${
                  isGood ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
                }`}>
                  {isGood ? '+' : ''}{((item.current - item.previous) / item.previous * 100).toFixed(1)}%
                </span>
              </div>
            </div>
            <div className="h-2 bg-dark-800 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-accent-500 to-primary-500 transition-all duration-500"
                style={{ width: `${Math.min(progress, 100)}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  </div>
);
