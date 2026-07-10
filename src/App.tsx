import React from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import KPICards from './components/KPICard';
import { RevenueChart, CustomerSegmentChart, PredictionChart, PerformanceChart } from './components/Charts';
import Heatmap from './components/Heatmap';
import InsightsPanel from './components/InsightsPanel';

function App() {
  return (
    <div className="min-h-screen bg-dark-950 text-white overflow-hidden">
      {/* Ambient background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent-500/5 rounded-full blur-3xl" />
      </div>

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="ml-64 relative z-10">
        {/* Header */}
        <Header />

        {/* Dashboard Content */}
        <main className="pt-24 px-6 pb-8">
          {/* Page Title Section */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full bg-accent-500/10 border border-accent-500/20 text-xs text-accent-400 font-medium">
                Premium Package - ₹14,999
              </span>
            </div>
            <h1 className="text-3xl font-bold text-gradient mb-1">Professional AI Suite</h1>
            <p className="text-dark-400">Executive Analytics Dashboard - Real-time AI-powered business insights</p>
          </div>

          {/* KPI Cards */}
          <section className="mb-8">
            <KPICards />
          </section>

          {/* Charts Row 1 */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <RevenueChart />
            <CustomerSegmentChart />
          </section>

          {/* Charts Row 2 */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <PredictionChart />
            <PerformanceChart />
          </section>

          {/* Bottom Section */}
          <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <Heatmap />
            <InsightsPanel />
          </section>

          {/* Footer */}
          <footer className="mt-12 pt-6 border-t border-accent-500/10">
            <div className="flex items-center justify-between text-xs text-dark-500">
              <p>Professional AI Suite - Executive Analytics Dashboard</p>
              <p>Includes: AI Data Analytics | Revenue Analytics | Customer Analytics | AI Predictions | KPI Dashboard | Charts | Heatmaps | Business Insights | Performance Reports</p>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}

export default App;
