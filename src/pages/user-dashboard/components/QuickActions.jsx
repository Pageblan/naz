import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';


const QuickActions = ({ notificationCount = 0 }) => {
  const quickActionItems = [
    {
      title: "Browse Courses",
      description: "Discover new wellness courses",
      icon: "Search",
      color: "text-primary",
      bgColor: "bg-primary/10",
      borderColor: "border-primary/20",
      link: "/course-catalog"
    },
    {
      title: "Profile Settings",
      description: "Update your preferences",
      icon: "Settings",
      color: "text-accent",
      bgColor: "bg-accent/10",
      borderColor: "border-accent/20",
      link: "/user-dashboard"
    },
    {
      title: "Support Center",
      description: "Get help and resources",
      icon: "HelpCircle",
      color: "text-secondary",
      bgColor: "bg-secondary/10",
      borderColor: "border-secondary/20",
      link: "/user-dashboard"
    },
    {
      title: "Notifications",
      description: "View your updates",
      icon: "Bell",
      color: "text-warning",
      bgColor: "bg-warning/10",
      borderColor: "border-warning/20",
      link: "/user-dashboard",
      badge: notificationCount > 0 ? notificationCount : null
    }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-semibold text-foreground">
          Quick Actions
        </h2>
        <Icon name="Zap" size={20} className="text-primary" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {quickActionItems?.map((item, index) => (
          <Link
            key={index}
            to={item?.link}
            className="group block"
          >
            <div className={`p-4 rounded-lg border ${item?.borderColor} ${item?.bgColor} hover:shadow-wellness transition-wellness group-hover:scale-105`}>
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 rounded-lg ${item?.bgColor} border ${item?.borderColor} flex items-center justify-center ${item?.color}`}>
                  <Icon name={item?.icon} size={20} />
                </div>
                
                {item?.badge && (
                  <span className="bg-warning text-warning-foreground text-xs font-medium px-2 py-1 rounded-full">
                    {item?.badge}
                  </span>
                )}
              </div>
              
              <h3 className="font-heading font-medium text-foreground mb-1 group-hover:text-primary transition-wellness">
                {item?.title}
              </h3>
              <p className="text-sm text-muted-foreground font-body">
                {item?.description}
              </p>
              
              <div className="flex items-center mt-3 text-primary group-hover:translate-x-1 transition-wellness">
                <span className="text-sm font-body font-medium mr-2">
                  Go to {item?.title?.toLowerCase()}
                </span>
                <Icon name="ArrowRight" size={16} />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;