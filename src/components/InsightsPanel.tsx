import React from 'react';
import { TrendingUp, AlertTriangle, Target, Clock, ArrowRight, Sparkles } from 'lucide-react';
import { businessInsights } from '../data/mockData';

const iconMap: Record<string, React.ElementType> = {
  TrendingUp,
  AlertTriangle,
  Target,
  Clock,
};

const impactColors: Record<string, string> = {
  high: 'bg-accent-500/10 text-accent-400 border-accent-500/20',
  critical: 'bg-red-500/10 text-red-400 border-red-500/20',
  medium: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
};

const InsightCard: React.FC<{
  type: string;
  title: string;
  description: string;
  confidence: number;
  impact: string;
  icon: string;
}> = ({ type, title, description, confidence, impact, icon }) => {
  const IconComponent = iconMap[icon] || Sparkles;

  return (
    <div className={`glass-card rounded-xl p-4 hover:scale-[1.01] transition-transform duration-200 cursor-pointer ${
      impact === 'critical' ? 'ring-1 ring-red-500/30' : ''
    }`}>
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-lg ${impactColors[impact]}`}>
          <IconComponent className="w-4 h-4" />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <h4 className="text-sm font-medium text-white">{title}</h4>
            <span className={`px-2 py-0.5 rounded-md text-xs font-medium border ${impactColors[impact]}`}>
              {impact.charAt(0).toUpperCase() + impact.slice(1)}
            </span>
          </div>
          <p className="text-xs text-dark-400 mb-3 line-clamp-2">{description}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-16 h-1.5 bg-dark-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-accent-500 to-primary-500 rounded-full"
                  style={{ width: `${confidence}%` }}
                />
              </div>
              <span className="text-xs text-dark-400">{confidence}% confidence</span>
            </div>
            <ArrowRight className="w-4 h-4 text-dark-500 hover:text-accent-400 transition-colors" />
          </div>
        </div>
      </div>
    </div>
  );
};

const InsightsPanel: React.FC = () => (
  <div className="glass-card rounded-2xl p-6">
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-accent-500/10">
          <Sparkles className="w-5 h-5 text-accent-400" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white">AI Business Insights</h3>
          <p className="text-xs text-dark-400 mt-1">Real-time actionable intelligence</p>
        </div>
      </div>
      <button className="px-4 py-2 rounded-lg bg-accent-500/10 border border-accent-500/20 text-accent-400 text-sm hover:bg-accent-500/20 transition-colors">
        View All
      </button>
    </div>

    <div className="space-y-3">
      {businessInsights.map((insight) => (
        <InsightCard key={insight.id} {...insight} />
      ))}
    </div>
  </div>
);

export default InsightsPanel;
