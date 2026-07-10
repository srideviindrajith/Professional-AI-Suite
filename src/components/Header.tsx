import React from 'react';
import { Search, Bell, Menu, Sparkles } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="glass-card fixed top-0 left-64 right-0 h-16 flex items-center justify-between px-6 z-40">
      <div className="flex items-center gap-4">
        <button className="lg:hidden text-dark-300 hover:text-white transition-colors">
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-xl font-semibold text-white">Executive Analytics</h2>
          <p className="text-xs text-dark-400">Real-time insights powered by AI</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative hidden md:block">
          <input
            type="text"
            placeholder="Search analytics..."
            className="w-64 pl-10 pr-4 py-2 rounded-xl bg-dark-800/50 text-dark-200 text-sm placeholder-dark-500 border border-accent-500/10 focus:outline-none focus:border-accent-500/30 transition-colors"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500" />
        </div>

        {/* AI Status */}
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-accent-500/10 border border-accent-500/20">
          <Sparkles className="w-4 h-4 text-accent-400" />
          <span className="text-xs font-medium text-accent-400">AI Active</span>
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
        </div>

        {/* Notifications */}
        <button className="relative p-2 rounded-xl bg-dark-800/50 text-dark-300 hover:bg-dark-700/50 hover:text-white transition-all">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-accent-500" />
        </button>

        {/* Current Time */}
        <div className="hidden lg:block text-right">
          <p className="text-sm font-medium text-white">
            {new Date().toLocaleTimeString('en-US', {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </p>
          <p className="text-xs text-dark-400">
            {new Date().toLocaleDateString('en-US', {
              weekday: 'short',
              month: 'short',
              day: 'numeric',
            })}
          </p>
        </div>
      </div>
    </header>
  );
};

export default Header;
