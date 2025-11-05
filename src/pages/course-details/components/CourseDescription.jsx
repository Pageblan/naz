import React from 'react';
import Icon from '../../../components/AppIcon';

const CourseDescription = ({ course }) => {
  return (
    <div className="space-y-8">
      {/* About This Course */}
      <div className="bg-card rounded-lg shadow-wellness p-6">
        <h2 className="text-2xl font-heading font-semibold text-foreground mb-4">
          About This Course
        </h2>
        <div className="prose prose-sm max-w-none text-foreground">
          <p className="text-muted-foreground leading-relaxed mb-4">
            {course?.fullDescription}
          </p>
          <p className="text-muted-foreground leading-relaxed">
            {course?.additionalDescription}
          </p>
        </div>
      </div>
      {/* Learning Objectives */}
      <div className="bg-card rounded-lg shadow-wellness p-6">
        <h2 className="text-2xl font-heading font-semibold text-foreground mb-4">
          What You'll Learn
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          {course?.learningObjectives?.map((objective, index) => (
            <div key={index} className="flex items-start space-x-3">
              <Icon name="CheckCircle" size={20} className="text-success mt-0.5 flex-shrink-0" />
              <span className="text-muted-foreground">{objective}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Prerequisites & Requirements */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-card rounded-lg shadow-wellness p-6">
          <h3 className="text-xl font-heading font-semibold text-foreground mb-4">
            Prerequisites
          </h3>
          <ul className="space-y-2">
            {course?.prerequisites?.map((prerequisite, index) => (
              <li key={index} className="flex items-start space-x-3">
                <Icon name="Dot" size={16} className="text-primary mt-1 flex-shrink-0" />
                <span className="text-muted-foreground">{prerequisite}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-card rounded-lg shadow-wellness p-6">
          <h3 className="text-xl font-heading font-semibold text-foreground mb-4">
            Course Requirements
          </h3>
          <ul className="space-y-2">
            {course?.requirements?.map((requirement, index) => (
              <li key={index} className="flex items-start space-x-3">
                <Icon name="Dot" size={16} className="text-primary mt-1 flex-shrink-0" />
                <span className="text-muted-foreground">{requirement}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {/* Course Features */}
      <div className="bg-card rounded-lg shadow-wellness p-6">
        <h2 className="text-2xl font-heading font-semibold text-foreground mb-6">
          Course Features
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {course?.features?.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Icon name={feature?.icon} size={24} className="text-primary" />
              </div>
              <h4 className="font-medium text-foreground mb-2">{feature?.title}</h4>
              <p className="text-sm text-muted-foreground">{feature?.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CourseDescription;