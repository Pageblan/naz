import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import AuthenticatedHeader from '../../components/ui/AuthenticatedHeader';
import NavigationBreadcrumbs from '../../components/ui/NavigationBreadcrumbs';
import VideoPlayer from './components/VideoPlayer';
import LessonSidebar from './components/LessonSidebar';
import LessonNavigation from './components/LessonNavigation';
import KeyboardShortcuts from '../lesson-player/components/KeyboardShortcuts';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const LessonPlayer = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // State management
  const [currentUser] = useState({
    name: "Alex Johnson",
    avatar: "https://images.unsplash.com/photo-1611695434398-4f4b330623e6",
    avatarAlt: "Professional headshot of young man with brown hair in casual blue shirt"
  });

  const [lessonProgress, setLessonProgress] = useState({
    currentTime: 0,
    watchedPercentage: 0,
    isCompleted: false,
    canComplete: false
  });

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [showMobileControls, setShowMobileControls] = useState(false);

  // Mock lesson data
  const mockLesson = {
    id: 1,
    title: "Introduction to Mindfulness Meditation",
    description: `Welcome to your journey into mindfulness meditation. In this foundational lesson, you'll learn the core principles of mindfulness practice and discover how to cultivate present-moment awareness.\n\nThis lesson covers:\n• Understanding mindfulness and its benefits\n• Basic breathing techniques\n• Setting up your meditation space\n• Common challenges and how to overcome them\n\nBy the end of this lesson, you'll have the tools to begin your daily mindfulness practice with confidence.`,
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    duration: "18 minutes",
    courseId: "mindfulness-mastery",
    lessonNumber: 1,
    totalLessons: 12,
    nextLessonUnlockDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days from now
  };

  const mockCourse = {
    id: "mindfulness-mastery",
    title: "Complete Mindfulness & Meditation Mastery",
    instructor: "Dr. Sarah Chen",
    totalLessons: 12,
    currentLesson: 1
  };

  // Responsive design detection
  useEffect(() => {
    const checkMobileView = () => {
      setIsMobileView(window.innerWidth < 1024);
    };

    checkMobileView();
    window.addEventListener('resize', checkMobileView);
    return () => window.removeEventListener('resize', checkMobileView);
  }, []);

  // Video progress tracking
  const handleVideoProgress = (currentTime, percentage) => {
    setLessonProgress((prev) => ({
      ...prev,
      currentTime,
      watchedPercentage: percentage,
      canComplete: percentage >= 80 // Allow completion at 80% watched
    }));
  };

  const handleVideoComplete = () => {
    setLessonProgress((prev) => ({
      ...prev,
      isCompleted: true,
      watchedPercentage: 100
    }));
  };

  const handleLessonComplete = () => {
    setLessonProgress((prev) => ({
      ...prev,
      isCompleted: true
    }));

    // Show success message or redirect
    console.log('Lesson completed! Next lesson unlocks in 7 days.');
  };

  // Keyboard shortcuts handlers
  const handleTogglePlay = () => {
    console.log('Toggle play/pause');
  };

  const handleSeek = (seconds) => {
    console.log('Seek video:', seconds);
  };

  const handleVolumeChange = (change) => {
    console.log('Volume change:', change);
  };

  const handleToggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  // Breadcrumb configuration
  const breadcrumbConfig = [
  { label: 'Dashboard', path: '/user-dashboard', icon: 'LayoutDashboard' },
  { label: mockCourse?.title, path: '/course-details', icon: 'BookOpen' },
  { label: mockLesson?.title, path: '/lesson-player', icon: 'Play' }];


  return (
    <div className="min-h-screen bg-background">
      <AuthenticatedHeader user={currentUser} />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Breadcrumbs */}
          <NavigationBreadcrumbs
            customBreadcrumbs={breadcrumbConfig}
            showProgress={true}
            currentStep={mockLesson?.lessonNumber}
            totalSteps={mockLesson?.totalLessons} />


          {/* Desktop Layout */}
          {!isMobileView ?
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Main Video Area */}
              <div className="lg:col-span-3 space-y-6">
                {/* Video Player */}
                <div className="aspect-video">
                  <VideoPlayer
                  videoUrl={mockLesson?.videoUrl}
                  onProgress={handleVideoProgress}
                  onComplete={handleVideoComplete}
                  savedPosition={lessonProgress?.currentTime}
                  lessonTitle={mockLesson?.title} />

                </div>

                {/* Lesson Info Card */}
                <div className="bg-card border border-border rounded-lg shadow-wellness p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h1 className="font-heading font-bold text-2xl text-foreground mb-2">
                        {mockLesson?.title}
                      </h1>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <Icon name="User" size={16} />
                          <span>{mockCourse?.instructor}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Icon name="Clock" size={16} />
                          <span>{mockLesson?.duration}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Icon name="BookOpen" size={16} />
                          <span>Lesson {mockLesson?.lessonNumber} of {mockLesson?.totalLessons}</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Progress Indicator */}
                    <div className="flex items-center space-x-3">
                      <div className="text-right">
                        <p className="text-sm font-medium text-foreground">
                          {Math.round(lessonProgress?.watchedPercentage)}% Complete
                        </p>
                        <div className="w-24 h-2 bg-muted rounded-full overflow-hidden mt-1">
                          <div
                          className="h-full bg-primary transition-all duration-300"
                          style={{ width: `${lessonProgress?.watchedPercentage}%` }} />

                        </div>
                      </div>
                      {lessonProgress?.isCompleted &&
                    <div className="w-8 h-8 bg-success rounded-full flex items-center justify-center">
                          <Icon name="Check" size={16} className="text-success-foreground" />
                        </div>
                    }
                    </div>
                  </div>

                  {/* Course Navigation */}
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <Button
                    variant="outline"
                    iconName="ChevronLeft"
                    iconPosition="left"
                    disabled>

                      Previous Lesson
                    </Button>
                    
                    <Button
                    variant="ghost"
                    iconName="List"
                    iconPosition="left"
                    onClick={() => navigate('/course-details')}>

                      View All Lessons
                    </Button>
                    
                    <Button
                    variant="outline"
                    iconName="ChevronRight"
                    iconPosition="right"
                    disabled={!lessonProgress?.isCompleted}>

                      Next Lesson
                    </Button>
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1 space-y-6">
                <LessonSidebar
                lesson={mockLesson}
                course={mockCourse}
                onComplete={handleLessonComplete}
                isCompleted={lessonProgress?.isCompleted}
                canComplete={lessonProgress?.canComplete}
                nextLessonUnlockDate={mockLesson?.nextLessonUnlockDate} />

                
                <LessonNavigation
                currentLesson={mockLesson?.lessonNumber}
                totalLessons={mockLesson?.totalLessons}
                courseId={mockLesson?.courseId} />

              </div>
            </div> : (

          /* Mobile Layout */
          <div className="space-y-4">
              {/* Mobile Video Player */}
              <div className="aspect-video">
                <VideoPlayer
                videoUrl={mockLesson?.videoUrl}
                onProgress={handleVideoProgress}
                onComplete={handleVideoComplete}
                savedPosition={lessonProgress?.currentTime}
                lessonTitle={mockLesson?.title} />

              </div>
              {/* Mobile Lesson Info */}
              <div className="bg-card border border-border rounded-lg shadow-wellness p-4">
                <h1 className="font-heading font-bold text-xl text-foreground mb-2">
                  {mockLesson?.title}
                </h1>
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                  <span>{mockCourse?.instructor}</span>
                  <span>{mockLesson?.duration}</span>
                </div>
                
                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                    <span>Progress</span>
                    <span>{Math.round(lessonProgress?.watchedPercentage)}%</span>
                  </div>
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div
                    className="h-full bg-primary transition-all duration-300"
                    style={{ width: `${lessonProgress?.watchedPercentage}%` }} />

                  </div>
                </div>

                {/* Mobile Controls */}
                <div className="flex space-x-2">
                  <Button
                  variant="outline"
                  size="sm"
                  fullWidth
                  iconName="List"
                  iconPosition="left"
                  onClick={() => setShowMobileControls(!showMobileControls)}>

                    Lesson Details
                  </Button>
                  <Button
                  variant="default"
                  size="sm"
                  fullWidth
                  disabled={!lessonProgress?.canComplete}
                  iconName="CheckCircle"
                  iconPosition="left"
                  onClick={handleLessonComplete}>

                    Complete
                  </Button>
                </div>
              </div>
              {/* Mobile Expandable Content */}
              {showMobileControls &&
            <div className="space-y-4">
                  <LessonSidebar
                lesson={mockLesson}
                course={mockCourse}
                onComplete={handleLessonComplete}
                isCompleted={lessonProgress?.isCompleted}
                canComplete={lessonProgress?.canComplete}
                nextLessonUnlockDate={mockLesson?.nextLessonUnlockDate} />

                  
                  <LessonNavigation
                currentLesson={mockLesson?.lessonNumber}
                totalLessons={mockLesson?.totalLessons}
                courseId={mockLesson?.courseId} />

                </div>
            }
            </div>)
          }
        </div>
      </main>
      {/* Keyboard Shortcuts (Desktop Only) */}
      {!isMobileView &&
      <KeyboardShortcuts
        onTogglePlay={handleTogglePlay}
        onSeek={handleSeek}
        onVolumeChange={handleVolumeChange}
        onToggleFullscreen={handleToggleFullscreen} />

      }
    </div>);

};

export default LessonPlayer;