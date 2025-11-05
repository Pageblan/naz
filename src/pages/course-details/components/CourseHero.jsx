import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CourseHero = ({ course, onEnroll, isEnrolled }) => {
  return (
    <div className="bg-card rounded-lg shadow-wellness overflow-hidden">
      <div className="grid lg:grid-cols-2 gap-8 p-6 lg:p-8">
        {/* Course Image */}
        <div className="relative">
          <div className="aspect-video rounded-lg overflow-hidden bg-muted">
            <Image
              src={course?.heroImage}
              alt={course?.heroImageAlt}
              className="w-full h-full object-cover"
            />
          </div>
          {course?.hasPreview && (
            <div className="absolute inset-0 flex items-center justify-center">
              <Button
                variant="default"
                size="lg"
                iconName="Play"
                iconPosition="left"
                className="bg-background/90 hover:bg-background text-foreground shadow-wellness-md"
              >
                Preview Course
              </Button>
            </div>
          )}
        </div>

        {/* Course Info */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                {course?.category}
              </span>
              <div className="flex items-center space-x-1">
                <Icon name="Star" size={16} className="text-warning fill-current" />
                <span className="text-sm font-medium text-foreground">{course?.rating}</span>
                <span className="text-sm text-muted-foreground">({course?.reviewCount} reviews)</span>
              </div>
            </div>
            
            <h1 className="text-3xl lg:text-4xl font-heading font-semibold text-foreground mb-4">
              {course?.title}
            </h1>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              {course?.shortDescription}
            </p>
          </div>

          {/* Instructor */}
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full overflow-hidden bg-muted">
              <Image
                src={course?.instructor?.avatar}
                alt={course?.instructor?.avatarAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="font-medium text-foreground">{course?.instructor?.name}</p>
              <p className="text-sm text-muted-foreground">{course?.instructor?.title}</p>
            </div>
          </div>

          {/* Course Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Icon name="Clock" size={16} className="text-muted-foreground" />
              <span className="text-sm text-foreground">{course?.duration}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Users" size={16} className="text-muted-foreground" />
              <span className="text-sm text-foreground">{course?.enrolledCount} students</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="BookOpen" size={16} className="text-muted-foreground" />
              <span className="text-sm text-foreground">{course?.lessonCount} lessons</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Award" size={16} className="text-muted-foreground" />
              <span className="text-sm text-foreground">Certificate included</span>
            </div>
          </div>

          {/* Pricing & Enrollment */}
          <div className="bg-background rounded-lg p-6 border border-border">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-3xl font-heading font-bold text-foreground">
                  ${course?.price}
                </span>
                {course?.originalPrice && (
                  <span className="text-lg text-muted-foreground line-through ml-2">
                    ${course?.originalPrice}
                  </span>
                )}
              </div>
              {course?.discount && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-success/10 text-success">
                  {course?.discount}% OFF
                </span>
              )}
            </div>
            
            <Button
              variant={isEnrolled ? "outline" : "default"}
              size="lg"
              fullWidth
              onClick={onEnroll}
              iconName={isEnrolled ? "CheckCircle" : "CreditCard"}
              iconPosition="left"
              className="mb-3"
            >
              {isEnrolled ? "Already Enrolled" : "Enroll Now"}
            </Button>
            
            <p className="text-xs text-muted-foreground text-center">
              30-day money-back guarantee
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseHero;