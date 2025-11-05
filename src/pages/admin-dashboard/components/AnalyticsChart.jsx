import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AnalyticsChart = () => {
  const [activeTab, setActiveTab] = useState('enrollments');

  const enrollmentData = [
    { month: 'Jan', enrollments: 45, revenue: 6750 },
    { month: 'Feb', enrollments: 52, revenue: 7800 },
    { month: 'Mar', enrollments: 48, revenue: 7200 },
    { month: 'Apr', enrollments: 61, revenue: 9150 },
    { month: 'May', enrollments: 55, revenue: 8250 },
    { month: 'Jun', enrollments: 67, revenue: 10050 },
    { month: 'Jul', enrollments: 59, revenue: 8850 },
    { month: 'Aug', enrollments: 73, revenue: 10950 },
    { month: 'Sep', enrollments: 68, revenue: 10200 },
    { month: 'Oct', enrollments: 82, revenue: 12300 },
    { month: 'Nov', enrollments: 76, revenue: 11400 }
  ];

  const coursePopularityData = [
    { name: 'Mindful Meditation', value: 35, color: '#6B8E6B' },
    { name: 'Stress Management', value: 25, color: '#8B7355' },
    { name: 'Nutrition Guide', value: 20, color: '#A67C52' },
    { name: 'Yoga Basics', value: 15, color: '#48BB78' },
    { name: 'Sleep Optimization', value: 5, color: '#ED8936' }
  ];

  const engagementData = [
    { week: 'Week 1', completion: 85, engagement: 92 },
    { week: 'Week 2', completion: 78, engagement: 88 },
    { week: 'Week 3', completion: 72, engagement: 85 },
    { week: 'Week 4', completion: 68, engagement: 82 },
    { week: 'Week 5', completion: 65, engagement: 79 },
    { week: 'Week 6', completion: 62, engagement: 76 },
    { week: 'Week 7', completion: 58, engagement: 73 },
    { week: 'Week 8', completion: 55, engagement: 70 }
  ];

  const tabs = [
    { id: 'enrollments', label: 'Enrollments', icon: 'Users' },
    { id: 'revenue', label: 'Revenue', icon: 'DollarSign' },
    { id: 'courses', label: 'Course Popularity', icon: 'BookOpen' },
    { id: 'engagement', label: 'User Engagement', icon: 'Activity' }
  ];

  const renderChart = () => {
    switch (activeTab) {
      case 'enrollments':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={enrollmentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(107, 142, 107, 0.1)" />
              <XAxis 
                dataKey="month" 
                stroke="#718096"
                fontSize={12}
              />
              <YAxis 
                stroke="#718096"
                fontSize={12}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: '#F7F6F3',
                  border: '1px solid rgba(107, 142, 107, 0.12)',
                  borderRadius: '8px'
                }}
              />
              <Bar 
                dataKey="enrollments" 
                fill="#6B8E6B"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        );

      case 'revenue':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={enrollmentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(107, 142, 107, 0.1)" />
              <XAxis 
                dataKey="month" 
                stroke="#718096"
                fontSize={12}
              />
              <YAxis 
                stroke="#718096"
                fontSize={12}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: '#F7F6F3',
                  border: '1px solid rgba(107, 142, 107, 0.12)',
                  borderRadius: '8px'
                }}
                formatter={(value) => [`$${value}`, 'Revenue']}
              />
              <Line 
                type="monotone" 
                dataKey="revenue" 
                stroke="#6B8E6B"
                strokeWidth={3}
                dot={{ fill: '#6B8E6B', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        );

      case 'courses':
        return (
          <div className="flex flex-col lg:flex-row items-center justify-center space-y-6 lg:space-y-0 lg:space-x-8">
            <ResponsiveContainer width="100%" height={300} className="lg:w-1/2">
              <PieChart>
                <Pie
                  data={coursePopularityData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100)?.toFixed(0)}%`}
                >
                  {coursePopularityData?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry?.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-3 lg:w-1/2">
              {coursePopularityData?.map((course, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: course?.color }}
                    />
                    <span className="font-medium text-foreground">{course?.name}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">{course?.value}%</span>
                </div>
              ))}
            </div>
          </div>
        );

      case 'engagement':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={engagementData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(107, 142, 107, 0.1)" />
              <XAxis 
                dataKey="week" 
                stroke="#718096"
                fontSize={12}
              />
              <YAxis 
                stroke="#718096"
                fontSize={12}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: '#F7F6F3',
                  border: '1px solid rgba(107, 142, 107, 0.12)',
                  borderRadius: '8px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="completion" 
                stroke="#6B8E6B"
                strokeWidth={2}
                name="Completion Rate"
              />
              <Line 
                type="monotone" 
                dataKey="engagement" 
                stroke="#A67C52"
                strokeWidth={2}
                name="Engagement Score"
              />
            </LineChart>
          </ResponsiveContainer>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-wellness overflow-hidden">
      <div className="p-6 border-b border-border">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0">
          <div>
            <h3 className="text-lg font-heading font-semibold text-foreground">
              Analytics Overview
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Platform performance and user engagement metrics
            </p>
          </div>
          <Button variant="outline" size="sm" iconName="Download" iconPosition="left">
            Export Report
          </Button>
        </div>
      </div>
      {/* Tab Navigation */}
      <div className="border-b border-border">
        <div className="flex overflow-x-auto">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium transition-wellness whitespace-nowrap ${
                activeTab === tab?.id
                  ? 'text-primary border-b-2 border-primary bg-primary/5' :'text-muted-foreground hover:text-foreground hover:bg-muted/30'
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span>{tab?.label}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Chart Content */}
      <div className="p-6">
        {renderChart()}
      </div>
      {/* Chart Summary */}
      <div className="px-6 pb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {activeTab === 'enrollments' && (
            <>
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <p className="text-2xl font-heading font-semibold text-foreground">686</p>
                <p className="text-sm text-muted-foreground">Total Enrollments</p>
              </div>
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <p className="text-2xl font-heading font-semibold text-success">+12.5%</p>
                <p className="text-sm text-muted-foreground">Growth Rate</p>
              </div>
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <p className="text-2xl font-heading font-semibold text-foreground">82</p>
                <p className="text-sm text-muted-foreground">This Month</p>
              </div>
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <p className="text-2xl font-heading font-semibold text-foreground">62.3</p>
                <p className="text-sm text-muted-foreground">Avg/Month</p>
              </div>
            </>
          )}
          
          {activeTab === 'revenue' && (
            <>
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <p className="text-2xl font-heading font-semibold text-foreground">$102,900</p>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
              </div>
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <p className="text-2xl font-heading font-semibold text-success">+18.2%</p>
                <p className="text-sm text-muted-foreground">Growth Rate</p>
              </div>
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <p className="text-2xl font-heading font-semibold text-foreground">$150</p>
                <p className="text-sm text-muted-foreground">Avg Order Value</p>
              </div>
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <p className="text-2xl font-heading font-semibold text-foreground">$9,354</p>
                <p className="text-sm text-muted-foreground">Monthly Avg</p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AnalyticsChart;