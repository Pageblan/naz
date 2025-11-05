import React from 'react';
import CourseCard from './CourseCard';
import Icon from '../../../components/AppIcon';

const FeaturedCourses = ({ courses, onEnrollNow }) => {
  if (!courses || courses?.length === 0) {
    return null;
  }

  return (
    <div className="mb-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
          <Icon name="Star" size={20} className="text-accent-foreground" />
        </div>
        <div>
          <h2 className="font-heading font-bold text-2xl text-foreground">Featured Courses</h2>
          <p className="text-muted-foreground">Hand-picked courses for your wellness journey</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {courses?.map((course) => (
          <CourseCard
            key={course?.id}
            course={course}
            onEnrollNow={onEnrollNow}
          />
        ))}
      </div>
    </div>
  );
};

export default FeaturedCourses;