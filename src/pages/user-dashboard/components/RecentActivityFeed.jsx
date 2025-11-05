import React from 'react';
import Icon from '../../../components/AppIcon';

const RecentActivityFeed = ({ activities }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'lesson_completed':
        return { name: 'CheckCircle', color: 'text-success' };
      case 'achievement_earned':
        return { name: 'Award', color: 'text-warning' };
      case 'course_enrolled':
        return { name: 'BookOpen', color: 'text-primary' };
      case 'lesson_unlocked':
        return { name: 'Unlock', color: 'text-accent' };
      case 'streak_milestone':
        return { name: 'Flame', color: 'text-warning' };
      default:
        return { name: 'Activity', color: 'text-muted-foreground' };
    }
  };

  const formatTimeAgo = (date) => {
    const now = new Date();
    const activityDate = new Date(date);
    const diffInHours = Math.floor((now - activityDate) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    
    return activityDate?.toLocaleDateString();
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-semibold text-foreground">
          Recent Activity
        </h2>
        <Icon name="Activity" size={20} className="text-primary" />
      </div>
      {activities?.length === 0 ? (
        <div className="text-center py-8">
          <Icon name="Calendar" size={48} className="text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground font-body">
            No recent activity. Start learning to see your progress here!
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {activities?.map((activity, index) => {
            const iconConfig = getActivityIcon(activity?.type);
            
            return (
              <div 
                key={activity?.id || index}
                className="flex items-start space-x-4 p-4 rounded-lg hover:bg-muted/50 transition-wellness"
              >
                <div className={`flex-shrink-0 w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center ${iconConfig?.color}`}>
                  <Icon name={iconConfig?.name} size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-body font-medium text-foreground mb-1">
                        {activity?.title}
                      </p>
                      <p className="text-sm text-muted-foreground font-body">
                        {activity?.description}
                      </p>
                      {activity?.courseTitle && (
                        <p className="text-xs text-primary font-body mt-1">
                          {activity?.courseTitle}
                        </p>
                      )}
                    </div>
                    
                    <div className="flex-shrink-0 ml-4">
                      <span className="text-xs text-muted-foreground font-mono">
                        {formatTimeAgo(activity?.timestamp)}
                      </span>
                    </div>
                  </div>
                  
                  {activity?.nextUnlock && (
                    <div className="mt-2 p-2 bg-primary/10 rounded border border-primary/20">
                      <div className="flex items-center">
                        <Icon name="Clock" size={14} className="text-primary mr-2" />
                        <span className="text-xs text-primary font-body">
                          Next lesson unlocks: {new Date(activity.nextUnlock)?.toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default RecentActivityFeed;