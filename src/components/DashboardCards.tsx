'use client';

import { TrendingUp, Users, Activity, IndianRupee } from 'lucide-react';

interface StatCard {
  id: string;
  title: string;
  value: string;
  icon: React.ReactNode;
  color: string;
  trend?: string;
}

/**
 * DashboardCards Component
 * Displays key statistics in a responsive grid
 * 
 * Features:
 * - 4 professional statistic cards
 * - Icons from Lucide React
 * - Hover effects
 * - Responsive grid (1 col mobile, 2 cols tablet, 4 cols desktop)
 * - Color-coded cards
 */
export default function DashboardCards() {
  // Statistics data
  const stats: StatCard[] = [
    {
      id: 'clients',
      title: 'Total Clients',
      value: '150+',
      icon: <Users size={32} />,
      color: 'from-blue-50 to-blue-100',
      trend: '+12% from last month',
    },
    {
      id: 'projects',
      title: 'Active Projects',
      value: '12',
      icon: <Activity size={32} />,
      color: 'from-green-50 to-green-100',
      trend: '+3 this month',
    },
    {
      id: 'leads',
      title: 'Monthly Leads',
      value: '340+',
      icon: <TrendingUp size={32} />,
      color: 'from-purple-50 to-purple-100',
      trend: '+45% increase',
    },
    {
      id: 'revenue',
      title: 'Revenue',
      value: '₹1.2L',
      icon: <IndianRupee size={32} />,
      color: 'from-orange-50 to-orange-100',
      trend: '+23% growth',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {stats.map((stat) => (
        <div
          key={stat.id}
          className="card overflow-hidden transition-all duration-300 hover:shadow-lg hover:scale-105"
        >
          {/* Background Gradient */}
          <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl ${stat.color} rounded-full -mr-8 -mt-8 opacity-50`} />

          {/* Content */}
          <div className="relative z-10">
            {/* Header with Icon */}
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-secondary-text text-sm md:text-base font-medium">
                {stat.title}
              </h3>
              <div className="text-primary-blue opacity-80">
                {stat.icon}
              </div>
            </div>

            {/* Value */}
            <div className="mb-3">
              <p className="text-3xl md:text-4xl font-bold text-primary-text">
                {stat.value}
              </p>
            </div>

            {/* Trend */}
            {stat.trend && (
              <p className="text-xs md:text-sm text-green-600 font-medium">
                📈 {stat.trend}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
