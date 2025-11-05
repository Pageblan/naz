import React, { useState, useEffect } from 'react';
import AuthenticatedHeader from '../../components/ui/AuthenticatedHeader';
import NavigationBreadcrumbs from '../../components/ui/NavigationBreadcrumbs';
import WelcomeSection from './components/WelcomeSection';
import EnrolledCourseCard from './components/EnrolledCourseCard';
import RecentActivityFeed from './components/RecentActivityFeed';
import QuickActions from './components/QuickActions';
import ProgressVisualization from './components/ProgressVisualization';
import CourseRecommendations from './components/CourseRecommendations';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const UserDashboard = () => {
  const [user] = useState({
    id: 1,
    firstName: "Sarah",
    lastName: "Johnson",
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    avatar: "https://images.unsplash.com/photo-1700561791890-a15d45b9c79d",
    avatarAlt: "Professional headshot of woman with shoulder-length brown hair wearing white blazer"
  });

  const [stats] = useState({
    coursesEnrolled: 3,
    overallProgress: 67,
    currentStreak: 5,
    totalTimeSpent: "24h 30m"
  });

  const [enrolledCourses] = useState([
  {
    id: 1,
    title: "Mindful Meditation Mastery",
    description: "Learn the fundamentals of mindfulness and meditation practices to reduce stress and improve mental clarity through guided sessions and practical exercises.",
    thumbnail: "https://images.unsplash.com/photo-1694540612352-d00912930156",
    thumbnailAlt: "Serene woman sitting cross-legged in meditation pose on wooden deck overlooking misty mountains at sunrise",
    progress: 75,
    currentLesson: 6,
    totalLessons: 8,
    status: "in-progress",
    nextLesson: "Advanced Breathing Techniques",
    nextLessonUnlockDate: null,
    timeSpent: "8h 45m"
  },
  {
    id: 2,
    title: "Nutrition for Optimal Health",
    description: "Discover evidence-based nutrition principles and meal planning strategies to fuel your body for peak performance and long-term wellness.",
    thumbnail: "https://images.unsplash.com/photo-1610415958584-11da4f652619",
    thumbnailAlt: "Colorful array of fresh vegetables, fruits, nuts and grains arranged on rustic wooden cutting board",
    progress: 45,
    currentLesson: 3,
    totalLessons: 10,
    status: "in-progress",
    nextLesson: "Micronutrients Deep Dive",
    nextLessonUnlockDate: "2025-11-10T00:00:00Z",
    timeSpent: "5h 20m"
  },
  {
    id: 3,
    title: "Stress Management Toolkit",
    description: "Build resilience and learn practical techniques to manage stress effectively in both personal and professional environments.",
    thumbnail: "https://images.unsplash.com/photo-1588341721966-6b674b8c5dc7",
    thumbnailAlt: "Peaceful workspace with journal, plants, and calming elements arranged on clean white desk",
    progress: 100,
    currentLesson: 7,
    totalLessons: 7,
    status: "completed",
    nextLesson: null,
    nextLessonUnlockDate: null,
    timeSpent: "10h 15m"
  }]
  );

  const [recentActivities] = useState([
  {
    id: 1,
    type: "lesson_completed",
    title: "Lesson Completed",
    description: "You completed 'Body Scan Meditation' in Mindful Meditation Mastery",
    courseTitle: "Mindful Meditation Mastery",
    timestamp: "2025-11-03T10:30:00Z",
    nextUnlock: "2025-11-10T00:00:00Z"
  },
  {
    id: 2,
    type: "achievement_earned",
    title: "Achievement Unlocked",
    description: "Earned 'Consistent Learner' badge for 5-day learning streak",
    timestamp: "2025-11-02T18:45:00Z"
  },
  {
    id: 3,
    type: "course_enrolled",
    title: "New Course Enrolled",
    description: "Successfully enrolled in 'Advanced Yoga Flow'",
    courseTitle: "Advanced Yoga Flow",
    timestamp: "2025-11-01T14:20:00Z"
  },
  {
    id: 4,
    type: "lesson_unlocked",
    title: "New Lesson Available",
    description: "Advanced Breathing Techniques is now available",
    courseTitle: "Mindful Meditation Mastery",
    timestamp: "2025-10-31T09:00:00Z"
  }]
  );

  const [progressData] = useState({
    totalTimeSpent: "24h 30m",
    weeklyGoal: "25h 0m",
    weeklyProgress: 98,
    completionRate: 85,
    averageSessionTime: "45m",
    longestStreak: 12,
    currentStreak: 5
  });

  const [recommendations] = useState([
  {
    id: 4,
    title: "Advanced Yoga Flow",
    description: "Take your yoga practice to the next level with challenging sequences and advanced poses designed to build strength and flexibility.",
    thumbnail: "https://images.unsplash.com/photo-1622587133988-70349a7942c8",
    thumbnailAlt: "Woman in black yoga attire performing advanced warrior pose on purple yoga mat in bright studio",
    duration: "6 weeks",
    enrolledCount: 1247,
    rating: 4.8,
    reviewCount: 156,
    difficulty: "Advanced",
    isNew: true,
    reasonForRecommendation: "Based on your completed Stress Management course"
  },
  {
    id: 5,
    title: "Sleep Optimization Secrets",
    description: "Master the science of sleep and learn evidence-based techniques to improve sleep quality and wake up refreshed every morning.",
    thumbnail: "https://images.unsplash.com/photo-1730914073128-aed7dcada43d",
    thumbnailAlt: "Peaceful bedroom scene with soft white bedding, dim lighting, and calming lavender on nightstand",
    duration: "4 weeks",
    enrolledCount: 892,
    rating: 4.9,
    reviewCount: 203,
    difficulty: "Beginner",
    isNew: false,
    reasonForRecommendation: "Complements your meditation practice"
  }]
  );

  const [notificationCount] = useState(3);

  useEffect(() => {
    document.title = "Dashboard - Nazbeth Wellness";
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <AuthenticatedHeader user={user} />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <NavigationBreadcrumbs />
          
          <WelcomeSection user={user} stats={stats} />
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content - Left Column */}
            <div className="lg:col-span-2 space-y-8">
              {/* Enrolled Courses Section */}
              <section>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-heading font-semibold text-foreground">
                    My Courses
                  </h2>
                  <Button
                    variant="outline"
                    iconName="Plus"
                    iconPosition="left"
                    onClick={() => window.location.href = '/course-catalog'}>

                    Browse More
                  </Button>
                </div>
                
                {enrolledCourses?.length === 0 ?
                <div className="bg-card rounded-lg border border-border p-8 text-center">
                    <Icon name="BookOpen" size={48} className="text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-heading font-medium text-foreground mb-2">
                      No Courses Yet
                    </h3>
                    <p className="text-muted-foreground font-body mb-6">
                      Start your wellness journey by enrolling in your first course.
                    </p>
                    <Button
                    variant="default"
                    iconName="Search"
                    iconPosition="left"
                    onClick={() => window.location.href = '/course-catalog'}>

                      Explore Courses
                    </Button>
                  </div> :

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {enrolledCourses?.map((course) =>
                  <EnrolledCourseCard key={course?.id} course={course} />
                  )}
                  </div>
                }
              </section>
              
              {/* Progress Visualization */}
              <ProgressVisualization progressData={progressData} />
              
              {/* Course Recommendations */}
              <CourseRecommendations recommendations={recommendations} />
            </div>
            
            {/* Sidebar - Right Column */}
            <div className="space-y-8">
              {/* Recent Activity Feed */}
              <RecentActivityFeed activities={recentActivities} />
              
              {/* Quick Actions */}
              <QuickActions notificationCount={notificationCount} />
              
              {/* Learning Reminder */}
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg border border-border p-6">
                <div className="flex items-start">
                  <Icon name="Calendar" size={24} className="text-primary mr-4 mt-1" />
                  <div>
                    <h3 className="font-heading font-semibold text-foreground mb-2">
                      Daily Learning Reminder
                    </h3>
                    <p className="text-sm text-muted-foreground font-body mb-4">
                      You're on a {stats?.currentStreak}-day streak! Keep it going by completing today's lesson.
                    </p>
                    <Button
                      variant="default"
                      size="sm"
                      iconName="Play"
                      iconPosition="left"
                      onClick={() => window.location.href = '/lesson-player'}>

                      Continue Learning
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>);

};

export default UserDashboard;