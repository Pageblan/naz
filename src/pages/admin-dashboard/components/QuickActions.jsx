import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const QuickActions = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showUserSearch, setShowUserSearch] = useState(false);

  const quickActionItems = [
    {
      title: 'Manual Enrollment',
      description: 'Enroll a user in a course manually',
      icon: 'UserPlus',
      color: 'primary',
      action: () => console.log('Manual enrollment')
    },
    {
      title: 'Process Refund',
      description: 'Handle refund requests and revoke access',
      icon: 'CreditCard',
      color: 'warning',
      action: () => console.log('Process refund')
    },
    {
      title: 'Send Notification',
      description: 'Broadcast message to all users',
      icon: 'Bell',
      color: 'accent',
      action: () => console.log('Send notification')
    },
    {
      title: 'Export Data',
      description: 'Download enrollment and analytics reports',
      icon: 'Download',
      color: 'secondary',
      action: () => console.log('Export data')
    },
    {
      title: 'System Backup',
      description: 'Create manual system backup',
      icon: 'Database',
      color: 'success',
      action: () => console.log('System backup')
    },
    {
      title: 'Clear Cache',
      description: 'Clear application cache and refresh data',
      icon: 'RefreshCw',
      color: 'error',
      action: () => console.log('Clear cache')
    }
  ];

  const recentSearches = [
    { name: 'Sarah Johnson', email: 'sarah.johnson@email.com', status: 'Active' },
    { name: 'Michael Chen', email: 'michael.chen@email.com', status: 'Inactive' },
    { name: 'Emma Rodriguez', email: 'emma.rodriguez@email.com', status: 'Active' }
  ];

  const getColorClasses = (color) => {
    switch (color) {
      case 'primary':
        return 'bg-primary/10 text-primary border-primary/20 hover:bg-primary/20';
      case 'success':
        return 'bg-success/10 text-success border-success/20 hover:bg-success/20';
      case 'warning':
        return 'bg-warning/10 text-warning border-warning/20 hover:bg-warning/20';
      case 'error':
        return 'bg-error/10 text-error border-error/20 hover:bg-error/20';
      case 'accent':
        return 'bg-accent/10 text-accent border-accent/20 hover:bg-accent/20';
      case 'secondary':
        return 'bg-secondary/10 text-secondary border-secondary/20 hover:bg-secondary/20';
      default:
        return 'bg-primary/10 text-primary border-primary/20 hover:bg-primary/20';
    }
  };

  const handleUserSearch = (query) => {
    setSearchQuery(query);
    setShowUserSearch(query?.length > 0);
  };

  return (
    <div className="space-y-6">
      {/* User Search */}
      <div className="bg-card border border-border rounded-lg shadow-wellness p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-heading font-semibold text-foreground">
              User Search
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Find and manage user accounts quickly
            </p>
          </div>
          <Button variant="outline" size="sm" iconName="Users" iconPosition="left">
            All Users
          </Button>
        </div>

        <div className="relative">
          <Input
            type="search"
            placeholder="Search by name, email, or enrollment ID..."
            value={searchQuery}
            onChange={(e) => handleUserSearch(e?.target?.value)}
            className="pr-10"
          />
          <Icon 
            name="Search" 
            size={20} 
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
          />
        </div>

        {showUserSearch && (
          <div className="mt-4 space-y-2">
            <p className="text-sm font-medium text-muted-foreground">Recent Searches</p>
            {recentSearches?.map((user, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-muted/20 rounded-lg hover:bg-muted/30 transition-wellness cursor-pointer">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                    <Icon name="User" size={16} className="text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{user?.name}</p>
                    <p className="text-sm text-muted-foreground">{user?.email}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    user?.status === 'Active' ?'bg-success/10 text-success' :'bg-muted text-muted-foreground'
                  }`}>
                    {user?.status}
                  </span>
                  <Button variant="ghost" size="sm" iconName="ExternalLink">
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {/* Quick Actions Grid */}
      <div className="bg-card border border-border rounded-lg shadow-wellness p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-heading font-semibold text-foreground">
              Quick Actions
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Common administrative tasks and operations
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickActionItems?.map((item, index) => (
            <button
              key={index}
              onClick={item?.action}
              className={`p-4 border rounded-lg text-left transition-wellness ${getColorClasses(item?.color)}`}
            >
              <div className="flex items-start space-x-3">
                <Icon name={item?.icon} size={24} />
                <div className="flex-1">
                  <h4 className="font-medium mb-1">{item?.title}</h4>
                  <p className="text-sm opacity-80">{item?.description}</p>
                </div>
                <Icon name="ChevronRight" size={16} className="opacity-60" />
              </div>
            </button>
          ))}
        </div>
      </div>
      {/* Recent Activity */}
      <div className="bg-card border border-border rounded-lg shadow-wellness p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-heading font-semibold text-foreground">
              Recent Activity
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Latest administrative actions and system events
            </p>
          </div>
          <Button variant="outline" size="sm" iconName="Clock" iconPosition="left">
            View All
          </Button>
        </div>

        <div className="space-y-3">
          {[
            {
              action: 'Manual enrollment processed',
              user: 'Sarah Johnson → Mindful Meditation Mastery',
              time: '5 minutes ago',
              icon: 'UserPlus',
              color: 'text-success'
            },
            {
              action: 'Refund processed',
              user: 'Michael Chen → $199.00 refunded',
              time: '12 minutes ago',
              icon: 'CreditCard',
              color: 'text-warning'
            },
            {
              action: 'System backup completed',
              user: 'Automated daily backup successful',
              time: '1 hour ago',
              icon: 'Database',
              color: 'text-primary'
            },
            {
              action: 'Notification sent',
              user: 'Weekly progress reminder to 247 users',
              time: '2 hours ago',
              icon: 'Bell',
              color: 'text-accent'
            }
          ]?.map((activity, index) => (
            <div key={index} className="flex items-center space-x-3 p-3 bg-muted/20 rounded-lg">
              <Icon name={activity?.icon} size={16} className={activity?.color} />
              <div className="flex-1">
                <p className="font-medium text-foreground">{activity?.action}</p>
                <p className="text-sm text-muted-foreground">{activity?.user}</p>
              </div>
              <span className="text-xs text-muted-foreground">{activity?.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuickActions;