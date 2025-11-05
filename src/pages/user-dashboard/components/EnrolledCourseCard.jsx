import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const EnrolledCourseCard = ({ course }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-success bg-success/10 border-success/20';
      case 'in-progress':
        return 'text-primary bg-primary/10 border-primary/20';
      case 'locked':
        return 'text-muted-foreground bg-muted border-border';
      default:
        return 'text-muted-foreground bg-muted border-border';
    }
  };

  const getNextLessonText = () => {
    if (course?.status === 'completed') {
      return 'Course Completed';
    }
    if (course?.nextLessonUnlockDate && new Date(course.nextLessonUnlockDate) > new Date()) {
      const unlockDate = new Date(course.nextLessonUnlockDate);
      const daysUntilUnlock = Math.ceil((unlockDate - new Date()) / (1000 * 60 * 60 * 24));
      return `Next lesson unlocks in ${daysUntilUnlock} day${daysUntilUnlock !== 1 ? 's' : ''}`;
    }
    return course?.nextLesson || 'Continue Learning';
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-wellness hover:shadow-wellness-md transition-wellness group">
      <div className="relative overflow-hidden rounded-t-lg">
        <Image
          src={course?.thumbnail}
          alt={course?.thumbnailAlt}
          className="w-full h-48 object-cover group-hover:scale-105 transition-wellness-slow"
        />
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(course?.status)}`}>
            {course?.status === 'in-progress' ? 'In Progress' : 
             course?.status === 'completed' ? 'Completed' : 'Locked'}
          </span>
        </div>
        <div className="absolute top-4 right-4">
          <div className="bg-background/90 backdrop-blur-sm rounded-full px-3 py-1">
            <span className="text-sm font-medium text-foreground">
              {course?.progress}%
            </span>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-lg font-heading font-semibold text-foreground mb-2 group-hover:text-primary transition-wellness">
            {course?.title}
          </h3>
          <p className="text-muted-foreground text-sm font-body line-clamp-2">
            {course?.description}
          </p>
        </div>
        
        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-body text-muted-foreground">
              Lesson {course?.currentLesson} of {course?.totalLessons}
            </span>
            <span className="text-sm font-body font-medium text-foreground">
              {course?.progress}%
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
            <div 
              className="h-full bg-primary transition-all duration-500 ease-out"
              style={{ width: `${course?.progress}%` }}
            />
          </div>
        </div>
        
        {/* Next Lesson Info */}
        <div className="mb-4 p-3 bg-muted/50 rounded-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Icon 
                name={course?.status === 'completed' ? 'CheckCircle' : 'Clock'} 
                size={16} 
                className={course?.status === 'completed' ? 'text-success' : 'text-primary'} 
              />
              <span className="ml-2 text-sm font-body text-foreground">
                {getNextLessonText()}
              </span>
            </div>
            {course?.timeSpent && (
              <span className="text-xs text-muted-foreground font-mono">
                {course?.timeSpent}
              </span>
            )}
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="flex gap-3">
          {course?.status !== 'completed' && (
            <Button
              variant="default"
              size="sm"
              fullWidth
              iconName="Play"
              iconPosition="left"
              disabled={course?.status === 'locked'}
              onClick={() => window.location.href = '/lesson-player'}
            >
              {course?.status === 'locked' ? 'Locked' : 'Continue'}
            </Button>
          )}
          
          <Link to="/course-details" className="flex-1">
            <Button
              variant="outline"
              size="sm"
              fullWidth
              iconName="Info"
              iconPosition="left"
            >
              Details
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default EnrolledCourseCard;