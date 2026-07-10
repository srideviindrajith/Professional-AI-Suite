import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, Users, BarChart2, Sparkles, Target } from 'lucide-react';
import { kpiData, formatCurrency, formatNumber } from '../data/mockData';

interface KPICardProps {
  icon: React.ElementType;
  label: string;
  value: string | number;
  change: number;
  trend: 'up' | 'down';
  accent?: boolean;
}

const KPICard: React.FC<KPICardProps> = ({ icon: Icon, label, value, change, trend, accent }) => (
  <div className={`glass-card rounded-2xl p-5 hover:scale-[1.02] transition-transform duration-300 ${accent ? 'ring-2 ring-accent-500/30 glow-blue' : ''}`}>
    <div className="flex items-start justify-between mb-3">
      <div className={`p-2.5 rounded-xl ${accent ? 'bg-accent-500/20' : 'bg-dark-700/50'}`}>
        <Icon className={`w-5 h-5 ${accent ? 'text-accent-400' : 'text-dark-400'}`} />
      </div>
      <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium ${
        trend === 'up' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
      }`}>
        {trend === 'up' ? (
          <TrendingUp className="w-3 h-3" />
        ) : (
          <TrendingDown className="w-3 h-3" />
        )}
        <span>{Math.abs(change)}%</span>
      </div>
    </div>
    <div>
      <p className="text-2xl font-bold text-white mb-1">{value}</p>
      <p className="text-xs text-dark-400 uppercase tracking-wide">{label}</p>
    </div>
  </div>
);

const KPICards: React.FC = () => {
  const cards = [
    {
      icon: DollarSign,
      label: kpiData.revenue.label,
      value: formatCurrency(kpiData.revenue.value),
      change: kpiData.revenue.change,
      trend: kpiData.revenue.trend as 'up' | 'down',
      accent: true,
    },
    {
      icon: Users,
      label: kpiData.customers.label,
      value: formatNumber(kpiData.customers.value),
      change: kpiData.customers.change,
      trend: kpiData.customers.trend as 'up' | 'down',
    },
    {
      icon: BarChart2,
      label: kpiData.growth.label,
      value: `${kpiData.growth.value}%`,
      change: kpiData.growth.change,
      trend: kpiData.growth.trend as 'up' | 'down',
    },
    {
      icon: Sparkles,
      label: kpiData.aiScore.label,
      value: `${kpiData.aiScore.value} / 100`,
      change: kpiData.aiScore.change,
      trend: kpiData.aiScore.trend as 'up' | 'down',
      accent: true,
    },
    {
      icon: Target,
      label: kpiData.forecast.label,
      value: formatCurrency(kpiData.forecast.value),
      change: kpiData.forecast.change,
      trend: kpiData.forecast.trend as 'up' | 'down',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
      {cards.map((card, index) => (
        <KPICard key={index} {...card} />
      ))}
    </div>
  );
};

export default KPICards;
