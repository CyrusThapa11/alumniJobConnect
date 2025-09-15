import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, UserCheck, Building2, FileText, TrendingUp } from 'lucide-react';

const stats = [
  {
    title: 'Total Alumni',
    value: '2,847',
    change: '+12%',
    changeType: 'increase' as const,
    icon: Users,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    title: 'Verified Profiles',
    value: '2,134',
    change: '+8%',
    changeType: 'increase' as const,
    icon: UserCheck,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  {
    title: 'Partner Employers',
    value: '156',
    change: '+23%',
    changeType: 'increase' as const,
    icon: Building2,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
  {
    title: 'Active Job Postings',
    value: '89',
    change: '+15%',
    changeType: 'increase' as const,
    icon: FileText,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
  },
];

export default function DashboardStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card key={stat.title} className="border-0 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <Icon className={`w-4 h-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="flex items-center mt-1">
                <TrendingUp className="w-3 h-3 text-green-500 mr-1" />
                <span className="text-xs text-green-600">{stat.change}</span>
                <span className="text-xs text-gray-500 ml-1">from last month</span>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}