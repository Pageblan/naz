import React from 'react';
import Icon from '../../../components/AppIcon';

const WelcomeSection = ({ user, stats }) => {
  const currentHour = new Date()?.getHours();
  const getGreeting = () => {
    if (currentHour < 12) return 'Good morning';
    if (currentHour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-6 mb-8 border border-border">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div className="mb-4 md:mb-0">
          <h1 className="text-2xl md:text-3xl font-heading font-semibold text-foreground mb-2">
            {getGreeting()}, {user?.firstName}! 👋
          </h1>
          <p className="text-muted-foreground font-body">
            Ready to continue your wellness journey? You're making great progress!
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="bg-background/80 backdrop-blur-sm rounded-lg p-4 text-center border border-border/50">
            <div className="flex items-center justify-center mb-2">
              <Icon name="BookOpen" size={20} className="text-primary mr-2" />
              <span className="text-2xl font-heading font-bold text-foreground">
                {stats?.coursesEnrolled}
              </span>
            </div>
            <p className="text-sm text-muted-foreground font-body">Courses Enrolled</p>
          </div>
          
          <div className="bg-background/80 backdrop-blur-sm rounded-lg p-4 text-center border border-border/50">
            <div className="flex items-center justify-center mb-2">
              <Icon name="Target" size={20} className="text-success mr-2" />
              <span className="text-2xl font-heading font-bold text-foreground">
                {stats?.overallProgress}%
              </span>
            </div>
            <p className="text-sm text-muted-foreground font-body">Overall Progress</p>
          </div>
          
          <div className="bg-background/80 backdrop-blur-sm rounded-lg p-4 text-center border border-border/50">
            <div className="flex items-center justify-center mb-2">
              <Icon name="Flame" size={20} className="text-warning mr-2" />
              <span className="text-2xl font-heading font-bold text-foreground">
                {stats?.currentStreak}
              </span>
            </div>
            <p className="text-sm text-muted-foreground font-body">Day Streak</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeSection;