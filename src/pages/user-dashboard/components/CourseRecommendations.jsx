import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CourseRecommendations = ({ recommendations }) => {
  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-semibold text-foreground">
          Recommended for You
        </h2>
        <Icon name="Compass" size={20} className="text-primary" />
      </div>
      {recommendations?.length === 0 ? (
        <div className="text-center py-8">
          <Icon name="BookOpen" size={48} className="text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground font-body mb-4">
            Complete more lessons to get personalized recommendations!
          </p>
          <Link to="/course-catalog">
            <Button variant="outline" iconName="Search" iconPosition="left">
              Browse All Courses
            </Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {recommendations?.map((course, index) => (
            <div 
              key={course?.id || index}
              className="flex flex-col sm:flex-row gap-4 p-4 rounded-lg border border-border hover:bg-muted/30 transition-wellness group"
            >
              <div className="flex-shrink-0">
                <div className="relative overflow-hidden rounded-lg">
                  <Image
                    src={course?.thumbnail}
                    alt={course?.thumbnailAlt}
                    className="w-full sm:w-24 h-32 sm:h-16 object-cover group-hover:scale-105 transition-wellness-slow"
                  />
                  {course?.isNew && (
                    <div className="absolute top-2 left-2">
                      <span className="bg-success text-success-foreground text-xs font-medium px-2 py-1 rounded-full">
                        New
                      </span>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-2">
                  <h3 className="font-heading font-medium text-foreground group-hover:text-primary transition-wellness mb-1 sm:mb-0">
                    {course?.title}
                  </h3>
                  <div className="flex items-center text-muted-foreground">
                    <Icon name="Clock" size={14} className="mr-1" />
                    <span className="text-sm font-body">{course?.duration}</span>
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground font-body mb-3 line-clamp-2">
                  {course?.description}
                </p>
                
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <Icon name="Users" size={14} className="text-muted-foreground mr-1" />
                      <span className="text-sm text-muted-foreground font-body">
                        {course?.enrolledCount} enrolled
                      </span>
                    </div>
                    
                    <div className="flex items-center">
                      <Icon name="Star" size={14} className="text-warning mr-1" />
                      <span className="text-sm text-muted-foreground font-body">
                        {course?.rating} ({course?.reviewCount})
                      </span>
                    </div>
                    
                    {course?.difficulty && (
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                        course?.difficulty === 'Beginner' ?'bg-success/10 text-success border border-success/20'
                          : course?.difficulty === 'Intermediate' ?'bg-warning/10 text-warning border border-warning/20' :'bg-error/10 text-error border border-error/20'
                      }`}>
                        {course?.difficulty}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    <Link to="/course-details">
                      <Button variant="outline" size="sm" iconName="Eye" iconPosition="left">
                        Preview
                      </Button>
                    </Link>
                    <Button 
                      variant="default" 
                      size="sm" 
                      iconName="Plus" 
                      iconPosition="left"
                      onClick={() => console.log('Enroll in course:', course?.id)}
                    >
                      Enroll
                    </Button>
                  </div>
                </div>
                
                {course?.reasonForRecommendation && (
                  <div className="mt-3 p-2 bg-primary/10 rounded border border-primary/20">
                    <div className="flex items-center">
                      <Icon name="Lightbulb" size={14} className="text-primary mr-2" />
                      <span className="text-xs text-primary font-body">
                        {course?.reasonForRecommendation}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
          
          <div className="pt-4 border-t border-border">
            <Link to="/course-catalog">
              <Button 
                variant="outline" 
                fullWidth 
                iconName="ArrowRight" 
                iconPosition="right"
              >
                View All Courses
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseRecommendations;