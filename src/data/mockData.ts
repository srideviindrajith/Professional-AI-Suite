export const kpiData = {
  revenue: {
    value: 2485000,
    change: 12.5,
    trend: 'up',
    currency: '₹',
    label: 'Revenue',
  },
  customers: {
    value: 12847,
    change: 8.2,
    trend: 'up',
    label: 'Customers',
  },
  growth: {
    value: 34.7,
    change: 5.3,
    trend: 'up',
    suffix: '%',
    label: 'Growth Rate',
  },
  aiScore: {
    value: 94.2,
    change: 2.1,
    trend: 'up',
    suffix: '/ 100',
    label: 'AI Score',
  },
  forecast: {
    value: 3124000,
    change: -2.4,
    trend: 'down',
    currency: '₹',
    label: '30-Day Forecast',
  },
  conversion: {
    value: 12.8,
    change: 1.5,
    trend: 'up',
    suffix: '%',
    label: 'Conversion Rate',
  },
};

export const revenueData = [
  { month: 'Jan', revenue: 1850000, target: 1800000 },
  { month: 'Feb', revenue: 1980000, target: 1900000 },
  { month: 'Mar', revenue: 2120000, target: 2000000 },
  { month: 'Apr', revenue: 2250000, target: 2100000 },
  { month: 'May', revenue: 2380000, target: 2200000 },
  { month: 'Jun', revenue: 2485000, target: 2300000 },
];

export const customerSegmentData = [
  { name: 'Enterprise', value: 4521, percentage: 35 },
  { name: 'SMB', value: 5126, percentage: 40 },
  { name: 'Startup', value: 2569, percentage: 20 },
  { name: 'Individual', value: 631, percentage: 5 },
];

export const predictionData = [
  { week: 'W1', predicted: 92, actual: 89 },
  { week: 'W2', predicted: 94, actual: 92 },
  { week: 'W3', predicted: 91, actual: 93 },
  { week: 'W4', predicted: 95, actual: 94 },
  { week: 'W5', predicted: 93, actual: null },
  { week: 'W6', predicted: 96, actual: null },
];

export const heatmapData = [
  { hour: 0, mon: 12, tue: 15, wed: 11, thu: 14, fri: 10, sat: 5, sun: 4 },
  { hour: 1, mon: 8, tue: 10, wed: 9, thu: 8, fri: 7, sat: 3, sun: 2 },
  { hour: 2, mon: 5, tue: 6, wed: 5, thu: 4, fri: 3, sat: 2, sun: 1 },
  { hour: 3, mon: 3, tue: 4, wed: 3, thu: 3, fri: 2, sat: 1, sun: 1 },
  { hour: 4, mon: 2, tue: 3, wed: 2, thu: 2, fri: 2, sat: 1, sun: 1 },
  { hour: 5, mon: 5, tue: 6, wed: 5, thu: 5, fri: 4, sat: 2, sun: 3 },
  { hour: 6, mon: 12, tue: 14, wed: 13, thu: 12, fri: 11, sat: 6, sun: 8 },
  { hour: 7, mon: 25, tue: 28, wed: 26, thu: 25, fri: 22, sat: 12, sun: 15 },
  { hour: 8, mon: 42, tue: 45, wed: 43, thu: 41, fri: 39, sat: 22, sun: 28 },
  { hour: 9, mon: 58, tue: 62, wed: 60, thu: 57, fri: 54, sat: 32, sun: 38 },
  { hour: 10, mon: 72, tue: 78, wed: 75, thu: 71, fri: 68, sat: 42, sun: 48 },
  { hour: 11, mon: 85, tue: 90, wed: 87, thu: 84, fri: 80, sat: 52, sun: 58 },
  { hour: 12, mon: 92, tue: 98, wed: 95, thu: 91, fri: 88, sat: 58, sun: 62 },
  { hour: 13, mon: 88, tue: 94, wed: 91, thu: 87, fri: 84, sat: 55, sun: 60 },
  { hour: 14, mon: 78, tue: 84, wed: 80, thu: 77, fri: 74, sat: 48, sun: 54 },
  { hour: 15, mon: 72, tue: 78, wed: 74, thu: 71, fri: 68, sat: 44, sun: 50 },
  { hour: 16, mon: 68, tue: 74, wed: 70, thu: 67, fri: 64, sat: 40, sun: 46 },
  { hour: 17, mon: 62, tue: 68, wed: 64, thu: 61, fri: 58, sat: 36, sun: 42 },
  { hour: 18, mon: 55, tue: 60, wed: 57, thu: 54, fri: 52, sat: 30, sun: 36 },
  { hour: 19, mon: 48, tue: 52, wed: 50, thu: 47, fri: 45, sat: 26, sun: 32 },
  { hour: 20, mon: 38, tue: 42, wed: 40, thu: 37, fri: 36, sat: 20, sun: 26 },
  { hour: 21, mon: 28, tue: 32, wed: 30, thu: 27, fri: 26, sat: 14, sun: 20 },
  { hour: 22, mon: 20, tue: 24, wed: 22, thu: 19, fri: 18, sat: 10, sun: 14 },
  { hour: 23, mon: 15, tue: 18, wed: 16, thu: 14, fri: 13, sat: 7, sun: 9 },
];

export const performanceMetrics = [
  { metric: 'Model Accuracy', current: 94.2, previous: 91.8, target: 95 },
  { metric: 'Response Time', current: 142, previous: 168, target: 130, unit: 'ms' },
  { metric: 'Throughput', current: 12847, previous: 11562, target: 15000, unit: 'req/s' },
  { metric: 'Error Rate', current: 0.12, previous: 0.18, target: 0.1, unit: '%' },
];

export const businessInsights = [
  {
    id: 1,
    type: 'prediction',
    title: 'Revenue Surge Expected',
    description: 'AI models predict a 15% revenue increase over the next quarter based on current growth patterns.',
    confidence: 92,
    impact: 'high',
    icon: 'TrendingUp',
  },
  {
    id: 2,
    type: 'anomaly',
    title: 'Customer Churn Alert',
    description: 'Unusual churn pattern detected in the Enterprise segment. Recommend immediate retention action.',
    confidence: 87,
    impact: 'critical',
    icon: 'AlertTriangle',
  },
  {
    id: 3,
    type: 'opportunity',
    title: 'Upsell Opportunity',
    description: '2,340 customers identified as high-probability upgrades to Premium tier.',
    confidence: 94,
    impact: 'medium',
    icon: 'Target',
  },
  {
    id: 4,
    type: 'insight',
    title: 'Peak Usage Pattern',
    description: 'Weekday 11AM-1PM shows 45% higher engagement. Optimize resource allocation.',
    confidence: 98,
    impact: 'medium',
    icon: 'Clock',
  },
];

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
};

export const formatNumber = (value: number): string => {
  return new Intl.NumberFormat('en-IN').format(value);
};

export const getHeatmapColor = (value: number): string => {
  const intensity = value / 100;
  if (intensity < 0.2) return 'rgba(14, 165, 233, 0.1)';
  if (intensity < 0.4) return 'rgba(14, 165, 233, 0.3)';
  if (intensity < 0.6) return 'rgba(14, 165, 233, 0.5)';
  if (intensity < 0.8) return 'rgba(14, 165, 233, 0.7)';
  return 'rgba(14, 165, 233, 0.9)';
};
