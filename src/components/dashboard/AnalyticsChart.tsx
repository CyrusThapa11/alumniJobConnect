import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from 'recharts';

const registrationData = [
  { month: 'Jan', registrations: 45, verifications: 38 },
  { month: 'Feb', registrations: 52, verifications: 46 },
  { month: 'Mar', registrations: 48, verifications: 44 },
  { month: 'Apr', registrations: 61, verifications: 52 },
  { month: 'May', registrations: 55, verifications: 48 },
  { month: 'Jun', registrations: 67, verifications: 59 },
];

const jobApplicationData = [
  { month: 'Jan', applications: 120, placements: 45 },
  { month: 'Feb', applications: 135, placements: 52 },
  { month: 'Mar', applications: 148, placements: 61 },
  { month: 'Apr', applications: 162, placements: 68 },
  { month: 'May', applications: 178, placements: 74 },
  { month: 'Jun', applications: 195, placements: 82 },
];

export default function AnalyticsChart() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Alumni Registration Trends</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={registrationData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis
                dataKey="month"
                stroke="#666"
                fontSize={12}
                tickLine={false}
              />
              <YAxis stroke="#666" fontSize={12} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                }}
              />
              <Line
                type="monotone"
                dataKey="registrations"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={{ fill: '#3b82f6', strokeWidth: 2 }}
                name="New Registrations"
              />
              <Line
                type="monotone"
                dataKey="verifications"
                stroke="#10b981"
                strokeWidth={2}
                dot={{ fill: '#10b981', strokeWidth: 2 }}
                name="Verifications"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Job Application Success</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={jobApplicationData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis
                dataKey="month"
                stroke="#666"
                fontSize={12}
                tickLine={false}
              />
              <YAxis stroke="#666" fontSize={12} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                }}
              />
              <Bar
                dataKey="applications"
                fill="#6366f1"
                name="Applications"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="placements"
                fill="#f59e0b"
                name="Successful Placements"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}