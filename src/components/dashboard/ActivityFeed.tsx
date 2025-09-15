import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { UserPlus, UserCheck, Building, FileText } from 'lucide-react';

interface Activity {
  id: string;
  type: 'registration' | 'verification' | 'employer' | 'job_posting';
  title: string;
  description: string;
  timestamp: string;
  status?: 'success' | 'pending' | 'info';
}

const activities: Activity[] = [
  {
    id: '1',
    type: 'registration',
    title: 'New Alumni Registration',
    description: 'Sarah Johnson (Class of 2020) registered on the platform',
    timestamp: '2 hours ago',
    status: 'info',
  },
  {
    id: '2',
    type: 'verification',
    title: 'Profile Verified',
    description: 'Michael Chen\'s profile has been successfully verified',
    timestamp: '4 hours ago',
    status: 'success',
  },
  {
    id: '3',
    type: 'employer',
    title: 'New Employer Partnership',
    description: 'TechCorp has joined as a partner employer',
    timestamp: '6 hours ago',
    status: 'success',
  },
  {
    id: '4',
    type: 'job_posting',
    title: 'Job Posted',
    description: 'Software Engineer position posted by StartupXYZ',
    timestamp: '1 day ago',
    status: 'info',
  },
  {
    id: '5',
    type: 'registration',
    title: 'Bulk Import Completed',
    description: '15 new alumni profiles imported from CSV',
    timestamp: '2 days ago',
    status: 'success',
  },
];

const iconMap = {
  registration: UserPlus,
  verification: UserCheck,
  employer: Building,
  job_posting: FileText,
};

const colorMap = {
  success: 'bg-green-50 text-green-700 border-green-200',
  pending: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  info: 'bg-blue-50 text-blue-700 border-blue-200',
};

export default function ActivityFeed() {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => {
            const Icon = iconMap[activity.type];
            return (
              <div
                key={activity.id}
                className="flex items-start space-x-4 p-4 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors"
              >
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                    <Icon className="w-5 h-5 text-gray-600" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-medium text-gray-900">
                      {activity.title}
                    </h4>
                    {activity.status && (
                      <Badge
                        variant="outline"
                        className={colorMap[activity.status]}
                      >
                        {activity.status}
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    {activity.description}
                  </p>
                  <p className="text-xs text-gray-500 mt-2">
                    {activity.timestamp}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}