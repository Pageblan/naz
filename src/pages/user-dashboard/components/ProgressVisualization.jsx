import React from 'react';
import Icon from '../../../components/AppIcon';

const ProgressVisualization = ({ progressData }) => {
  const {
    totalTimeSpent = "0h 0m",
    weeklyGoal = "5h 0m",
    weeklyProgress = 60,
    completionRate = 85,
    averageSessionTime = "25m",
    longestStreak = 12,
    currentStreak = 5
  } = progressData;

  const progressItems = [
    {
      label: "Weekly Goal Progress",
      value: `${totalTimeSpent} / ${weeklyGoal}`,
      percentage: weeklyProgress,
      icon: "Target",
      color: "primary"
    },
    {
      label: "Completion Rate",
      value: `${completionRate}%`,
      percentage: completionRate,
      icon: "CheckCircle",
      color: "success"
    }
  ];

  const statsItems = [
    {
      label: "Total Time Spent",
      value: totalTimeSpent,
      icon: "Clock",
      color: "text-primary"
    },
    {
      label: "Avg. Session Time",
      value: averageSessionTime,
      icon: "Timer",
      color: "text-accent"
    },
    {
      label: "Current Streak",
      value: `${currentStreak} days`,
      icon: "Flame",
      color: "text-warning"
    },
    {
      label: "Longest Streak",
      value: `${longestStreak} days`,
      icon: "Award",
      color: "text-success"
    }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-semibold text-foreground">
          Progress Overview
        </h2>
        <Icon name="TrendingUp" size={20} className="text-primary" />
      </div>
      {/* Progress Bars */}
      <div className="space-y-6 mb-8">
        {progressItems?.map((item, index) => (
          <div key={index}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center">
                <Icon 
                  name={item?.icon} 
                  size={16} 
                  className={`mr-2 ${item?.color === 'primary' ? 'text-primary' : 'text-success'}`} 
                />
                <span className="text-sm font-body font-medium text-foreground">
                  {item?.label}
                </span>
              </div>
              <span className="text-sm font-body text-muted-foreground">
                {item?.value}
              </span>
            </div>
            
            <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
              <div 
                className={`h-full transition-all duration-700 ease-out ${
                  item?.color === 'primary' ? 'bg-primary' : 'bg-success'
                }`}
                style={{ width: `${Math.min(item?.percentage, 100)}%` }}
              />
            </div>
            
            <div className="flex justify-between mt-1">
              <span className="text-xs text-muted-foreground">0%</span>
              <span className="text-xs font-medium text-foreground">
                {item?.percentage}%
              </span>
              <span className="text-xs text-muted-foreground">100%</span>
            </div>
          </div>
        ))}
      </div>
      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        {statsItems?.map((stat, index) => (
          <div 
            key={index}
            className="p-4 bg-muted/50 rounded-lg border border-border hover:bg-muted/70 transition-wellness"
          >
            <div className="flex items-center mb-2">
              <Icon name={stat?.icon} size={16} className={`mr-2 ${stat?.color}`} />
              <span className="text-xs text-muted-foreground font-body">
                {stat?.label}
              </span>
            </div>
            <p className="text-lg font-heading font-semibold text-foreground">
              {stat?.value}
            </p>
          </div>
        ))}
      </div>
      {/* Motivational Message */}
      <div className="mt-6 p-4 bg-primary/10 rounded-lg border border-primary/20">
        <div className="flex items-start">
          <Icon name="Sparkles" size={20} className="text-primary mr-3 mt-0.5" />
          <div>
            <p className="text-sm font-body font-medium text-foreground mb-1">
              Keep up the great work! 🎉
            </p>
            <p className="text-xs text-muted-foreground font-body">
              You're {weeklyProgress >= 100 ? 'exceeding' : 'on track to meet'} your weekly learning goal. 
              {currentStreak > 0 && ` Your ${currentStreak}-day streak shows real commitment!`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressVisualization;