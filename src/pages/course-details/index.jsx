import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PublicHeader from '../../components/ui/PublicHeader';
import NavigationBreadcrumbs from '../../components/ui/NavigationBreadcrumbs';
import CourseHero from './components/CourseHero';
import CourseCurriculum from './components/CourseCurriculum';
import CourseDescription from './components/CourseDescription';
import InstructorProfile from './components/InstructorProfile';
import StudentTestimonials from './components/StudentTestimonials';
import EnrollmentModal from './components/EnrollmentModal';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const CourseDetails = () => {
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [showEnrollmentModal, setShowEnrollmentModal] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  // Mock course data
  const courseData = {
    id: 1,
    title: "Complete Mindfulness & Meditation Mastery",
    shortDescription: "Transform your life through evidence-based mindfulness practices and meditation techniques designed for modern wellness seekers.",
    fullDescription: `This comprehensive course combines ancient wisdom with modern science to help you develop a sustainable mindfulness and meditation practice. You'll learn proven techniques to reduce stress, improve focus, and cultivate inner peace in your daily life.`,
    additionalDescription: `Through guided meditations, practical exercises, and expert instruction, you'll discover how to integrate mindfulness into every aspect of your life. Whether you're a complete beginner or looking to deepen your existing practice, this course provides the tools and knowledge you need for lasting transformation.`,
    category: "Mindfulness",
    price: 197,
    originalPrice: 297,
    discount: 33,
    rating: 4.8,
    reviewCount: 2847,
    enrolledCount: 15420,
    duration: "8 weeks",
    lessonCount: 42,
    heroImage: "https://images.unsplash.com/photo-1694540612352-d00912930156",
    heroImageAlt: "Peaceful woman meditating in lotus position on wooden deck overlooking serene mountain lake at sunrise",
    hasPreview: true,
    instructor: {
      name: "Dr. Sarah Chen",
      title: "Mindfulness Expert & Clinical Psychologist",
      avatar: "https://images.unsplash.com/photo-1706565029882-6f25f1d9af65",
      avatarAlt: "Professional headshot of Asian woman with shoulder-length black hair wearing white blazer smiling warmly",
      rating: 4.9,
      studentCount: 45000,
      courseCount: 12,
      bio: `Dr. Sarah Chen is a renowned mindfulness expert and clinical psychologist with over 15 years of experience helping individuals transform their lives through meditation and mindfulness practices.`,
      experience: `She has trained with leading meditation teachers worldwide and holds certifications in Mindfulness-Based Stress Reduction (MBSR) and Mindfulness-Based Cognitive Therapy (MBCT). Her approach combines traditional contemplative practices with evidence-based psychological interventions.`,
      credentials: [
      "Ph.D. in Clinical Psychology, Stanford University",
      "Certified MBSR Instructor, University of Massachusetts",
      "Certified MBCT Therapist, Oxford Mindfulness Centre",
      "Licensed Clinical Psychologist, California Board"],

      specializations: ["Mindfulness", "Stress Reduction", "Anxiety Management", "Sleep Improvement", "Focus Enhancement"],
      socialLinks: [
      { platform: "Linkedin", url: "https://linkedin.com/in/sarahchen" },
      { platform: "Twitter", url: "https://twitter.com/drsarahchen" }]

    },
    learningObjectives: [
    "Master fundamental mindfulness and meditation techniques",
    "Develop a consistent daily practice that fits your lifestyle",
    "Learn to manage stress and anxiety through mindful awareness",
    "Improve focus, concentration, and mental clarity",
    "Cultivate emotional resilience and inner peace",
    "Apply mindfulness to relationships and communication",
    "Create healthy boundaries and work-life balance",
    "Build self-compassion and reduce self-criticism"],

    prerequisites: [
    "No prior meditation experience required",
    "Open mind and willingness to practice regularly",
    "Commitment to dedicate 15-20 minutes daily for practice"],

    requirements: [
    "Quiet space for meditation practice",
    "Comfortable seating (chair or cushion)",
    "Notebook for reflection exercises",
    "Stable internet connection for video lessons"],

    features: [
    {
      icon: "Play",
      title: "Video Lessons",
      description: "42 high-quality video lessons with guided practices"
    },
    {
      icon: "Download",
      title: "Audio Downloads",
      description: "Downloadable meditation tracks for offline practice"
    },
    {
      icon: "Award",
      title: "Certificate",
      description: "Completion certificate upon finishing the course"
    },
    {
      icon: "Users",
      title: "Community",
      description: "Access to private student community forum"
    }]

  };

  const curriculum = [
  {
    title: "Foundation of Mindfulness",
    lessons: [
    { title: "What is Mindfulness?", duration: 15, type: "video", isPreview: true, isCompleted: false, isLocked: false },
    { title: "The Science Behind Meditation", duration: 20, type: "video", isPreview: false, isCompleted: false, isLocked: false },
    { title: "Setting Up Your Practice Space", duration: 12, type: "video", isPreview: false, isCompleted: false, isLocked: false },
    { title: "Basic Breathing Techniques", duration: 18, type: "video", isPreview: true, isCompleted: false, isLocked: false },
    { title: "Week 1 Reflection", duration: 10, type: "quiz", isPreview: false, isCompleted: false, isLocked: false }]

  },
  {
    title: "Breath Awareness & Body Scanning",
    lessons: [
    { title: "Deep Breathing Meditation", duration: 25, type: "video", isPreview: false, isCompleted: false, isLocked: true },
    { title: "Progressive Body Scan", duration: 30, type: "video", isPreview: false, isCompleted: false, isLocked: true },
    { title: "Mindful Movement Practices", duration: 22, type: "video", isPreview: false, isCompleted: false, isLocked: true },
    { title: "Dealing with Physical Discomfort", duration: 15, type: "video", isPreview: false, isCompleted: false, isLocked: true },
    { title: "Week 2 Practice Assessment", duration: 8, type: "quiz", isPreview: false, isCompleted: false, isLocked: true }]

  },
  {
    title: "Mindful Awareness in Daily Life",
    lessons: [
    { title: "Mindful Eating Practices", duration: 20, type: "video", isPreview: false, isCompleted: false, isLocked: true },
    { title: "Walking Meditation", duration: 18, type: "video", isPreview: false, isCompleted: false, isLocked: true },
    { title: "Mindful Communication", duration: 25, type: "video", isPreview: false, isCompleted: false, isLocked: true },
    { title: "Technology and Mindfulness", duration: 16, type: "video", isPreview: false, isCompleted: false, isLocked: true },
    { title: "Integration Exercises", duration: 12, type: "quiz", isPreview: false, isCompleted: false, isLocked: true }]

  }];


  const testimonials = [
  {
    name: "Jennifer Martinez",
    avatar: "https://images.unsplash.com/photo-1618085219724-c59ba48e08cd",
    avatarAlt: "Professional headshot of Hispanic woman with curly brown hair wearing navy blue blouse smiling confidently",
    rating: 5,
    review: "This course completely transformed my relationship with stress and anxiety. Dr. Chen\'s teaching style is so clear and compassionate. I now have a daily practice that I actually look forward to!",
    date: "2 weeks ago",
    courseProgress: "Completed"
  },
  {
    name: "Michael Thompson",
    avatar: "https://images.unsplash.com/photo-1616707694728-599b59672d82",
    avatarAlt: "Professional headshot of Caucasian man with short brown hair wearing gray suit jacket smiling warmly",
    rating: 5,
    review: "As a busy executive, I was skeptical about meditation. But this course made it practical and achievable. My focus and decision-making have improved dramatically.",
    date: "1 month ago",
    courseProgress: "Completed"
  },
  {
    name: "Lisa Wang",
    avatar: "https://images.unsplash.com/photo-1668049221564-862149a48e10",
    avatarAlt: "Professional headshot of Asian woman with long black hair wearing white shirt smiling gently",
    rating: 4,
    review: "The progressive structure of this course is perfect. Each week builds naturally on the previous one. I\'m only halfway through but already feeling more centered and calm.",
    date: "3 days ago",
    courseProgress: "Week 4 of 8"
  }];


  const ratingBreakdown = [
  { stars: 5, percentage: 78 },
  { stars: 4, percentage: 18 },
  { stars: 3, percentage: 3 },
  { stars: 2, percentage: 1 },
  { stars: 1, percentage: 0 }];


  const handleEnroll = () => {
    if (isEnrolled) {
      // Navigate to course dashboard or lesson player
      window.location.href = '/lesson-player';
    } else {
      setShowEnrollmentModal(true);
    }
  };

  const handleEnrollmentComplete = () => {
    setIsEnrolled(true);
    setShowEnrollmentModal(false);
  };

  const breadcrumbs = [
  { label: 'Home', path: '/', icon: 'Home' },
  { label: 'Courses', path: '/course-catalog', icon: 'BookOpen' },
  { label: courseData?.title, path: '/course-details', icon: 'Info' }];


  return (
    <div className="min-h-screen bg-background">
      <PublicHeader />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <NavigationBreadcrumbs
            customBreadcrumbs={breadcrumbs}
            courseTitle={courseData?.title} />


          {/* Course Hero Section */}
          <CourseHero
            course={courseData}
            onEnroll={handleEnroll}
            isEnrolled={isEnrolled} />


          {/* Navigation Tabs */}
          <div className="mt-8 border-b border-border">
            <nav className="flex space-x-8">
              {[
              { id: 'overview', label: 'Overview', icon: 'Info' },
              { id: 'curriculum', label: 'Curriculum', icon: 'BookOpen' },
              { id: 'instructor', label: 'Instructor', icon: 'User' },
              { id: 'reviews', label: 'Reviews', icon: 'Star' }]?.
              map((tab) =>
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex items-center space-x-2 py-4 px-2 border-b-2 font-medium text-sm transition-wellness ${
                activeTab === tab?.id ?
                'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'}`
                }>

                  <Icon name={tab?.icon} size={16} />
                  <span>{tab?.label}</span>
                </button>
              )}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="mt-8">
            {activeTab === 'overview' &&
            <CourseDescription course={courseData} />
            }
            
            {activeTab === 'curriculum' &&
            <CourseCurriculum curriculum={curriculum} />
            }
            
            {activeTab === 'instructor' &&
            <InstructorProfile instructor={courseData?.instructor} />
            }
            
            {activeTab === 'reviews' &&
            <StudentTestimonials
              testimonials={testimonials}
              overallRating={courseData?.rating}
              ratingBreakdown={ratingBreakdown} />

            }
          </div>

          {/* Sticky Enrollment Bar (Mobile) */}
          <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 md:hidden z-40">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-2xl font-heading font-bold text-foreground">
                  ${courseData?.price}
                </span>
                {courseData?.originalPrice &&
                <span className="text-sm text-muted-foreground line-through ml-2">
                    ${courseData?.originalPrice}
                  </span>
                }
              </div>
              <Button
                variant={isEnrolled ? "outline" : "default"}
                onClick={handleEnroll}
                iconName={isEnrolled ? "CheckCircle" : "CreditCard"}
                iconPosition="left">

                {isEnrolled ? "Continue Learning" : "Enroll Now"}
              </Button>
            </div>
          </div>

          {/* Related Courses Section */}
          <div className="mt-16 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-heading font-semibold text-foreground">
                Related Courses
              </h2>
              <Link
                to="/course-catalog"
                className="text-primary hover:text-primary/80 font-medium transition-wellness">

                View All Courses
              </Link>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              {[
              {
                title: "Stress Management Fundamentals",
                price: 97,
                rating: 4.7,
                image: "https://images.unsplash.com/photo-1573878589886-a56a5ad6d7b7",
                imageAlt: "Calm woman practicing deep breathing exercises in bright modern office space"
              },
              {
                title: "Sleep Optimization Mastery",
                price: 127,
                rating: 4.6,
                image: "https://images.unsplash.com/photo-1698321014601-5bea6d5ffef6",
                imageAlt: "Peaceful bedroom setup with soft lighting and comfortable bedding for optimal sleep"
              },
              {
                title: "Emotional Intelligence Training",
                price: 157,
                rating: 4.8,
                image: "https://images.unsplash.com/photo-1677594333094-bc1baffab0ad",
                imageAlt: "Diverse group of professionals engaged in emotional intelligence workshop discussion"
              }]?.
              map((course, index) =>
              <Link
                key={index}
                to="/course-details"
                className="bg-card rounded-lg shadow-wellness overflow-hidden hover:shadow-wellness-md transition-wellness group">

                  <div className="aspect-video overflow-hidden">
                    <img
                    src={course?.image}
                    alt={course?.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-wellness-slow" />

                  </div>
                  <div className="p-4">
                    <h3 className="font-medium text-foreground mb-2 group-hover:text-primary transition-wellness">
                      {course?.title}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-heading font-bold text-foreground">
                        ${course?.price}
                      </span>
                      <div className="flex items-center space-x-1">
                        <Icon name="Star" size={14} className="text-warning fill-current" />
                        <span className="text-sm text-muted-foreground">{course?.rating}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              )}
            </div>
          </div>
        </div>
      </main>
      {/* Enrollment Modal */}
      <EnrollmentModal
        isOpen={showEnrollmentModal}
        onClose={() => setShowEnrollmentModal(false)}
        course={courseData}
        onEnroll={handleEnrollmentComplete} />

    </div>);

};

export default CourseDetails;