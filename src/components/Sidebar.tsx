import React from 'react';
import {
  LayoutDashboard,
  BarChart3,
  Users,
  TrendingUp,
  Settings,
  HelpCircle,
  Zap,
  Activity,
} from 'lucide-react';

interface NavItem {
  icon: React.ElementType;
  label: string;
  active?: boolean;
  badge?: number;
}

const Sidebar: React.FC = () => {
  const navItems: NavItem[] = [
    { icon: LayoutDashboard, label: 'Dashboard', active: true },
    { icon: BarChart3, label: 'Analytics' },
    { icon: Users, label: 'Customers' },
    { icon: TrendingUp, label: 'Predictions' },
    { icon: Activity, label: 'Performance', badge: 3 },
    { icon: Settings, label: 'Settings' },
    { icon: HelpCircle, label: 'Help' },
  ];

  return (
    <aside className="glass-sidebar fixed left-0 top-0 h-screen w-64 flex flex-col z-50">
      {/* Logo */}
      <div className="p-6 border-b border-accent-500/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-400 to-primary-500 flex items-center justify-center glow-blue">
            <Zap className="w-5 h-5 text-dark-950" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-white">AI Suite</h1>
            <p className="text-xs text-accent-400">Professional</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item, index) => (
          <button
            key={index}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
              item.active
                ? 'bg-accent-500/10 text-accent-400 glow-blue'
                : 'text-dark-300 hover:bg-dark-800/50 hover:text-white'
            }`}
          >
            <item.icon
              className={`w-5 h-5 ${
                item.active ? 'text-accent-400' : 'group-hover:text-accent-400'
              }`}
            />
            <span className="flex-1 text-left text-sm font-medium">{item.label}</span>
            {item.badge && (
              <span className="px-2 py-0.5 text-xs bg-accent-500 text-dark-950 rounded-full font-semibold">
                {item.badge}
              </span>
            )}
          </button>
        ))}
      </nav>

      {/* User Section */}
      <div className="p-4 border-t border-accent-500/10">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-accent-400 to-primary-500 flex items-center justify-center">
            <span className="text-sm font-semibold text-dark-950">JD</span>
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-white">John Doe</p>
            <p className="text-xs text-dark-400">Admin</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
