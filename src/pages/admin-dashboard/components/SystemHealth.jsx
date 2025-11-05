import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SystemHealth = () => {
  const [refreshing, setRefreshing] = useState(false);

  const systemStatus = [
    {
      service: 'Payment Webhooks',
      status: 'operational',
      lastCheck: '2 minutes ago',
      uptime: '99.9%',
      description: 'Stripe and Flutterwave webhooks processing normally'
    },
    {
      service: 'Email Delivery',
      status: 'operational',
      lastCheck: '5 minutes ago',
      uptime: '99.7%',
      description: 'Automated reminders and notifications sending successfully'
    },
    {
      service: 'Systeme.io CRM',
      status: 'operational',
      lastCheck: '1 minute ago',
      uptime: '99.8%',
      description: 'Contact syncing and marketing automation active'
    },
    {
      service: 'Video Streaming',
      status: 'degraded',
      lastCheck: '3 minutes ago',
      uptime: '98.2%',
      description: 'Slight delays in signed URL generation'
    },
    {
      service: 'Database',
      status: 'operational',
      lastCheck: '30 seconds ago',
      uptime: '99.9%',
      description: 'Connection pooling and audit logging functioning normally'
    },
    {
      service: 'External Audit',
      status: 'maintenance',
      lastCheck: '15 minutes ago',
      uptime: '95.1%',
      description: 'Google Sheets integration under scheduled maintenance'
    }
  ];

  const getStatusConfig = (status) => {
    switch (status) {
      case 'operational':
        return {
          color: 'text-success',
          bgColor: 'bg-success/10',
          icon: 'CheckCircle',
          label: 'Operational'
        };
      case 'degraded':
        return {
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          icon: 'AlertTriangle',
          label: 'Degraded'
        };
      case 'maintenance':
        return {
          color: 'text-accent',
          bgColor: 'bg-accent/10',
          icon: 'Settings',
          label: 'Maintenance'
        };
      case 'outage':
        return {
          color: 'text-error',
          bgColor: 'bg-error/10',
          icon: 'XCircle',
          label: 'Outage'
        };
      default:
        return {
          color: 'text-muted-foreground',
          bgColor: 'bg-muted/10',
          icon: 'HelpCircle',
          label: 'Unknown'
        };
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setRefreshing(false);
  };

  const overallHealth = () => {
    const operational = systemStatus?.filter(s => s?.status === 'operational')?.length;
    const total = systemStatus?.length;
    const percentage = Math.round((operational / total) * 100);
    
    if (percentage >= 90) return { status: 'healthy', color: 'text-success', label: 'All Systems Operational' };
    if (percentage >= 70) return { status: 'warning', color: 'text-warning', label: 'Some Issues Detected' };
    return { status: 'critical', color: 'text-error', label: 'Multiple Systems Affected' };
  };

  const health = overallHealth();

  return (
    <div className="bg-card border border-border rounded-lg shadow-wellness overflow-hidden">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-heading font-semibold text-foreground">
              System Health
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Real-time monitoring of platform services
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <div className={`flex items-center space-x-2 ${health?.color}`}>
              <Icon name="Activity" size={16} />
              <span className="text-sm font-medium">{health?.label}</span>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              iconName="RefreshCw" 
              iconPosition="left"
              loading={refreshing}
              onClick={handleRefresh}
            >
              Refresh
            </Button>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="space-y-4">
          {systemStatus?.map((service, index) => {
            const config = getStatusConfig(service?.status);
            
            return (
              <div key={index} className="flex items-center justify-between p-4 bg-muted/20 rounded-lg hover:bg-muted/30 transition-wellness">
                <div className="flex items-center space-x-4">
                  <div className={`p-2 rounded-lg ${config?.bgColor}`}>
                    <Icon name={config?.icon} size={20} className={config?.color} />
                  </div>
                  <div>
                    <div className="flex items-center space-x-3">
                      <h4 className="font-medium text-foreground">{service?.service}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${config?.bgColor} ${config?.color}`}>
                        {config?.label}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{service?.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center space-x-4">
                    <div>
                      <p className="text-sm font-medium text-foreground">{service?.uptime}</p>
                      <p className="text-xs text-muted-foreground">Uptime</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{service?.lastCheck}</p>
                      <p className="text-xs text-muted-foreground">Last Check</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="mt-6 pt-6 border-t border-border">
          <h4 className="font-medium text-foreground mb-4">Quick Actions</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <Button variant="outline" size="sm" iconName="Database" iconPosition="left" fullWidth>
              Database Logs
            </Button>
            <Button variant="outline" size="sm" iconName="Mail" iconPosition="left" fullWidth>
              Email Queue
            </Button>
            <Button variant="outline" size="sm" iconName="CreditCard" iconPosition="left" fullWidth>
              Payment Logs
            </Button>
            <Button variant="outline" size="sm" iconName="BarChart3" iconPosition="left" fullWidth>
              Performance
            </Button>
          </div>
        </div>

        {/* System Metrics */}
        <div className="mt-6 pt-6 border-t border-border">
          <h4 className="font-medium text-foreground mb-4">System Metrics</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-muted/30 rounded-lg">
              <Icon name="Server" size={24} className="text-primary mx-auto mb-2" />
              <p className="text-lg font-semibold text-foreground">2.3s</p>
              <p className="text-sm text-muted-foreground">Avg Response</p>
            </div>
            <div className="text-center p-4 bg-muted/30 rounded-lg">
              <Icon name="Cpu" size={24} className="text-accent mx-auto mb-2" />
              <p className="text-lg font-semibold text-foreground">34%</p>
              <p className="text-sm text-muted-foreground">CPU Usage</p>
            </div>
            <div className="text-center p-4 bg-muted/30 rounded-lg">
              <Icon name="HardDrive" size={24} className="text-secondary mx-auto mb-2" />
              <p className="text-lg font-semibold text-foreground">67%</p>
              <p className="text-sm text-muted-foreground">Storage Used</p>
            </div>
            <div className="text-center p-4 bg-muted/30 rounded-lg">
              <Icon name="Wifi" size={24} className="text-success mx-auto mb-2" />
              <p className="text-lg font-semibold text-foreground">1,247</p>
              <p className="text-sm text-muted-foreground">Active Sessions</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemHealth;