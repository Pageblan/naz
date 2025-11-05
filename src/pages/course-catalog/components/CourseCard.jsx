import React from 'react';
import { Link } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CourseCard = ({ course, onEnrollNow }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    })?.format(price);
  };

  const formatDuration = (duration) => {
    if (duration >= 60) {
      const hours = Math.floor(duration / 60);
      const minutes = duration % 60;
      return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`;
    }
    return `${duration}m`;
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden shadow-wellness hover:shadow-wellness-md transition-wellness group">
      {/* Course Image */}
      <div className="relative overflow-hidden h-48">
        <Image
          src={course?.image}
          alt={course?.imageAlt}
          className="w-full h-full object-cover group-hover:scale-105 transition-wellness-slow"
        />
        {course?.featured && (
          <div className="absolute top-3 left-3 bg-accent text-accent-foreground px-2 py-1 rounded-md text-xs font-medium">
            Featured
          </div>
        )}
        {course?.difficulty && (
          <div className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm text-foreground px-2 py-1 rounded-md text-xs font-medium">
            {course?.difficulty}
          </div>
        )}
      </div>
      {/* Course Content */}
      <div className="p-6">
        {/* Category */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-md">
            {course?.category}
          </span>
          <div className="flex items-center space-x-1">
            <Icon name="Star" size={14} className="text-warning fill-current" />
            <span className="text-sm font-medium text-foreground">{course?.rating}</span>
            <span className="text-xs text-muted-foreground">({course?.reviewCount})</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="font-heading font-semibold text-lg text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-wellness">
          {course?.title}
        </h3>

        {/* Instructor */}
        <div className="flex items-center space-x-2 mb-3">
          <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center">
            <Icon name="User" size={12} className="text-primary" />
          </div>
          <span className="text-sm text-muted-foreground">{course?.instructor}</span>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {course?.description}
        </p>

        {/* Course Stats */}
        <div className="flex items-center justify-between mb-4 text-xs text-muted-foreground">
          <div className="flex items-center space-x-1">
            <Icon name="Clock" size={14} />
            <span>{formatDuration(course?.duration)}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Users" size={14} />
            <span>{course?.enrollmentCount} enrolled</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="BookOpen" size={14} />
            <span>{course?.lessonCount} lessons</span>
          </div>
        </div>

        {/* Price and Actions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="font-heading font-bold text-lg text-foreground">
              {formatPrice(course?.price)}
            </span>
            {course?.originalPrice && course?.originalPrice > course?.price && (
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(course?.originalPrice)}
              </span>
            )}
          </div>
          
          <div className="flex items-center space-x-2">
            <Link to="/course-details">
              <Button variant="outline" size="sm">
                Learn More
              </Button>
            </Link>
            <Button 
              variant="default" 
              size="sm"
              onClick={() => onEnrollNow(course)}
            >
              Enroll Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;