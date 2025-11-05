import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LessonSidebar = ({ 
  lesson,
  course,
  onComplete,
  isCompleted = false,
  canComplete = false,
  nextLessonUnlockDate = null
}) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showCompleteModal, setShowCompleteModal] = useState(false);

  const mockLesson = {
    id: 1,
    title: "Introduction to Mindfulness Meditation",
    description: `Welcome to your journey into mindfulness meditation. In this foundational lesson, you'll learn the core principles of mindfulness practice and discover how to cultivate present-moment awareness.\n\nThis lesson covers:\n• Understanding mindfulness and its benefits\n• Basic breathing techniques\n• Setting up your meditation space\n• Common challenges and how to overcome them\n\nBy the end of this lesson, you'll have the tools to begin your daily mindfulness practice with confidence.`,
    duration: "18 minutes",
    resources: [
      {
        id: 1,
        title: "Mindfulness Quick Reference Guide",
        type: "pdf",
        size: "2.3 MB",
        url: "#"
      },
      {
        id: 2,
        title: "Guided Meditation Audio (10 min)",
        type: "audio",
        size: "8.1 MB",
        url: "#"
      },
      {
        id: 3,
        title: "Daily Practice Tracker",
        type: "pdf",
        size: "1.2 MB",
        url: "#"
      }
    ],
    keyPoints: [
      "Mindfulness is about present-moment awareness without judgment",
      "Start with just 5-10 minutes of daily practice",
      "Focus on your breath as an anchor for attention",
      "It\'s normal for your mind to wander - gently return to the breath",
      "Consistency is more important than duration"
    ]
  };

  const mockCourse = {
    title: "Complete Mindfulness & Meditation Mastery",
    instructor: "Dr. Sarah Chen",
    totalLessons: 12,
    currentLesson: 1
  };

  const currentLesson = lesson || mockLesson;
  const currentCourse = course || mockCourse;

  const handleCompleteLesson = () => {
    setShowCompleteModal(true);
  };

  const confirmComplete = () => {
    onComplete();
    setShowCompleteModal(false);
  };

  const getFileIcon = (type) => {
    switch (type) {
      case 'pdf': return 'FileText';
      case 'audio': return 'Headphones';
      case 'video': return 'Video';
      default: return 'Download';
    }
  };

  const formatUnlockDate = (date) => {
    if (!date) return '';
    return new Date(date)?.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <>
      <div className="bg-card border border-border rounded-lg shadow-wellness h-full flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-border">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h2 className="font-heading font-semibold text-lg text-foreground mb-2">
                {currentLesson?.title}
              </h2>
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <Icon name="Clock" size={16} />
                  <span>{currentLesson?.duration}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="BookOpen" size={16} />
                  <span>Lesson {currentCourse?.currentLesson} of {currentCourse?.totalLessons}</span>
                </div>
              </div>
            </div>
            {isCompleted && (
              <div className="flex items-center space-x-1 text-success">
                <Icon name="CheckCircle" size={20} />
                <span className="text-sm font-medium">Completed</span>
              </div>
            )}
          </div>

          {/* Course Info */}
          <div className="bg-muted rounded-md p-3">
            <p className="font-medium text-foreground text-sm mb-1">{currentCourse?.title}</p>
            <p className="text-muted-foreground text-xs">with {currentCourse?.instructor}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-border">
          <div className="flex">
            {[
              { id: 'overview', label: 'Overview', icon: 'Info' },
              { id: 'resources', label: 'Resources', icon: 'Download' },
              { id: 'notes', label: 'Notes', icon: 'FileText' }
            ]?.map(tab => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 text-sm font-medium transition-colors ${
                  activeTab === tab?.id
                    ? 'text-primary border-b-2 border-primary bg-primary/5' :'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon name={tab?.icon} size={16} />
                <span>{tab?.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-6 overflow-y-auto">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-heading font-medium text-foreground mb-3">Lesson Description</h3>
                <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-line">
                  {currentLesson?.description}
                </p>
              </div>

              {currentLesson?.keyPoints && (
                <div>
                  <h3 className="font-heading font-medium text-foreground mb-3">Key Takeaways</h3>
                  <ul className="space-y-2">
                    {currentLesson?.keyPoints?.map((point, index) => (
                      <li key={index} className="flex items-start space-x-2 text-sm">
                        <Icon name="CheckCircle2" size={16} className="text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {activeTab === 'resources' && (
            <div className="space-y-4">
              <h3 className="font-heading font-medium text-foreground">Downloadable Resources</h3>
              {currentLesson?.resources?.length > 0 ? (
                <div className="space-y-3">
                  {currentLesson?.resources?.map(resource => (
                    <div key={resource?.id} className="flex items-center justify-between p-3 bg-muted rounded-md">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-primary/10 rounded-md flex items-center justify-center">
                          <Icon name={getFileIcon(resource?.type)} size={16} className="text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground text-sm">{resource?.title}</p>
                          <p className="text-muted-foreground text-xs">{resource?.size}</p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="Download"
                        iconPosition="left"
                        onClick={() => window.open(resource?.url, '_blank')}
                      >
                        Download
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Icon name="Package" size={48} className="text-muted-foreground mx-auto mb-3" />
                  <p className="text-muted-foreground">No resources available for this lesson</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'notes' && (
            <div className="space-y-4">
              <h3 className="font-heading font-medium text-foreground">Your Notes</h3>
              <textarea
                placeholder="Take notes as you watch... Your notes will be saved automatically."
                className="w-full h-40 p-3 border border-border rounded-md bg-background text-foreground placeholder-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Notes are saved automatically</span>
                <span>Last saved: 2 minutes ago</span>
              </div>
            </div>
          )}
        </div>

        {/* Complete Lesson Button */}
        <div className="p-6 border-t border-border">
          {isCompleted ? (
            <div className="flex items-center justify-center space-x-2 text-success">
              <Icon name="CheckCircle" size={20} />
              <span className="font-medium">Lesson Completed</span>
            </div>
          ) : (
            <Button
              variant="default"
              fullWidth
              disabled={!canComplete}
              onClick={handleCompleteLesson}
              iconName="CheckCircle"
              iconPosition="left"
            >
              {canComplete ? 'Mark as Complete' : 'Keep Watching to Complete'}
            </Button>
          )}

          {nextLessonUnlockDate && (
            <div className="mt-3 p-3 bg-warning/10 border border-warning/20 rounded-md">
              <div className="flex items-start space-x-2">
                <Icon name="Clock" size={16} className="text-warning mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-warning">Next Lesson Unlocks</p>
                  <p className="text-xs text-muted-foreground">{formatUnlockDate(nextLessonUnlockDate)}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Complete Lesson Modal */}
      {showCompleteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-background border border-border rounded-lg shadow-wellness-lg max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center">
                  <Icon name="CheckCircle" size={24} className="text-success" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-foreground">Complete Lesson?</h3>
                  <p className="text-muted-foreground text-sm">Mark this lesson as completed</p>
                </div>
              </div>

              <div className="bg-muted rounded-md p-4 mb-6">
                <p className="text-sm text-foreground mb-2">
                  <strong>Next lesson will unlock in 7 days</strong>
                </p>
                <p className="text-xs text-muted-foreground">
                  This gives you time to practice what you've learned before moving forward.
                </p>
              </div>

              <div className="flex space-x-3">
                <Button
                  variant="outline"
                  fullWidth
                  onClick={() => setShowCompleteModal(false)}
                >
                  Cancel
                </Button>
                <Button
                  variant="default"
                  fullWidth
                  onClick={confirmComplete}
                  iconName="CheckCircle"
                  iconPosition="left"
                >
                  Complete Lesson
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default LessonSidebar;