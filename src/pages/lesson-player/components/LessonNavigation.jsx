import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LessonNavigation = ({ 
  currentLesson = 1,
  totalLessons = 12,
  previousLesson = null,
  nextLesson = null,
  courseId = "mindfulness-mastery"
}) => {
  const mockLessons = [
    { id: 1, title: "Introduction to Mindfulness", isUnlocked: true, isCompleted: true },
    { id: 2, title: "Breathing Techniques", isUnlocked: true, isCompleted: false },
    { id: 3, title: "Body Scan Meditation", isUnlocked: false, isCompleted: false, unlockDate: "2025-11-10" },
    { id: 4, title: "Walking Meditation", isUnlocked: false, isCompleted: false, unlockDate: "2025-11-17" },
    { id: 5, title: "Loving-Kindness Practice", isUnlocked: false, isCompleted: false, unlockDate: "2025-11-24" }
  ];

  const formatUnlockDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  const getDaysUntilUnlock = (dateString) => {
    const unlockDate = new Date(dateString);
    const today = new Date();
    const diffTime = unlockDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-wellness">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="font-heading font-semibold text-foreground">Course Progress</h3>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="BookOpen" size={16} />
            <span>{currentLesson} of {totalLessons}</span>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="mt-3">
          <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
            <span>Progress</span>
            <span>{Math.round((currentLesson / totalLessons) * 100)}%</span>
          </div>
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${(currentLesson / totalLessons) * 100}%` }}
            />
          </div>
        </div>
      </div>
      {/* Lesson List */}
      <div className="p-4 space-y-2 max-h-80 overflow-y-auto">
        {mockLessons?.map((lesson, index) => {
          const isCurrentLesson = lesson?.id === currentLesson;
          const daysUntilUnlock = lesson?.unlockDate ? getDaysUntilUnlock(lesson?.unlockDate) : 0;
          
          return (
            <div
              key={lesson?.id}
              className={`flex items-center justify-between p-3 rounded-md transition-colors ${
                isCurrentLesson 
                  ? 'bg-primary/10 border border-primary/20' 
                  : lesson?.isUnlocked 
                    ? 'hover:bg-muted cursor-pointer' :'opacity-60'
              }`}
            >
              <div className="flex items-center space-x-3 flex-1">
                {/* Lesson Number/Status */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  lesson?.isCompleted 
                    ? 'bg-success text-success-foreground' 
                    : isCurrentLesson 
                      ? 'bg-primary text-primary-foreground'
                      : lesson?.isUnlocked 
                        ? 'bg-muted text-foreground border border-border'
                        : 'bg-muted text-muted-foreground'
                }`}>
                  {lesson?.isCompleted ? (
                    <Icon name="Check" size={16} />
                  ) : (
                    lesson?.id
                  )}
                </div>

                {/* Lesson Info */}
                <div className="flex-1 min-w-0">
                  <p className={`font-medium text-sm truncate ${
                    isCurrentLesson ? 'text-primary' : 'text-foreground'
                  }`}>
                    {lesson?.title}
                  </p>
                  {!lesson?.isUnlocked && lesson?.unlockDate && (
                    <p className="text-xs text-muted-foreground">
                      Unlocks {formatUnlockDate(lesson?.unlockDate)} ({daysUntilUnlock} days)
                    </p>
                  )}
                </div>

                {/* Status Icons */}
                <div className="flex items-center space-x-1">
                  {!lesson?.isUnlocked && (
                    <Icon name="Lock" size={16} className="text-muted-foreground" />
                  )}
                  {isCurrentLesson && (
                    <Icon name="Play" size={16} className="text-primary" />
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {/* Navigation Buttons */}
      <div className="p-4 border-t border-border">
        <div className="flex space-x-3">
          {previousLesson ? (
            <Button
              variant="outline"
              size="sm"
              iconName="ChevronLeft"
              iconPosition="left"
              className="flex-1"
              onClick={() => console.log('Navigate to previous lesson')}
            >
              Previous
            </Button>
          ) : (
            <Button
              variant="outline"
              size="sm"
              disabled
              className="flex-1"
            >
              Previous
            </Button>
          )}

          {nextLesson ? (
            <Button
              variant="default"
              size="sm"
              iconName="ChevronRight"
              iconPosition="right"
              className="flex-1"
              onClick={() => console.log('Navigate to next lesson')}
            >
              Next Lesson
            </Button>
          ) : (
            <Button
              variant="outline"
              size="sm"
              disabled
              className="flex-1"
            >
              Next Lesson
            </Button>
          )}
        </div>

        {/* Return to Dashboard */}
        <Link to="/user-dashboard" className="block mt-3">
          <Button
            variant="ghost"
            size="sm"
            fullWidth
            iconName="ArrowLeft"
            iconPosition="left"
          >
            Back to Dashboard
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default LessonNavigation;