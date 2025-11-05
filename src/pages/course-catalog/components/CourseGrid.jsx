import React from 'react';
import CourseCard from './CourseCard';
import Icon from '../../../components/AppIcon';

const CourseGrid = ({ courses, onEnrollNow, viewMode = 'grid', loading = false }) => {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="flex items-center space-x-3">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          <span className="text-muted-foreground">Loading courses...</span>
        </div>
      </div>
    );
  }

  if (!courses || courses?.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
          <Icon name="BookOpen" size={32} className="text-muted-foreground" />
        </div>
        <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
          No courses found
        </h3>
        <p className="text-muted-foreground max-w-md">
          We couldn't find any courses matching your criteria. Try adjusting your filters or search terms.
        </p>
      </div>
    );
  }

  const gridClasses = viewMode === 'grid' ?'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6' :'space-y-4';

  return (
    <div className={gridClasses}>
      {courses?.map((course) => (
        <CourseCard
          key={course?.id}
          course={course}
          onEnrollNow={onEnrollNow}
        />
      ))}
    </div>
  );
};

export default CourseGrid;