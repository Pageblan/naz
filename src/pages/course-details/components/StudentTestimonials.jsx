import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const StudentTestimonials = ({ testimonials, overallRating, ratingBreakdown }) => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials?.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials?.length) % testimonials?.length);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Icon
        key={index}
        name="Star"
        size={16}
        className={`${
          index < rating ? 'text-warning fill-current' : 'text-muted-foreground'
        }`}
      />
    ));
  };

  return (
    <div className="bg-card rounded-lg shadow-wellness p-6">
      <h2 className="text-2xl font-heading font-semibold text-foreground mb-6">
        Student Reviews
      </h2>
      {/* Overall Rating Summary */}
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
            <span className="text-4xl font-heading font-bold text-foreground">
              {overallRating}
            </span>
            <div className="flex space-x-1">
              {renderStars(Math.floor(overallRating))}
            </div>
          </div>
          <p className="text-muted-foreground">
            Based on {testimonials?.length} reviews
          </p>
        </div>

        {/* Rating Breakdown */}
        <div className="space-y-2">
          {ratingBreakdown?.map((breakdown, index) => (
            <div key={index} className="flex items-center space-x-3">
              <span className="text-sm text-foreground w-8">{breakdown?.stars}</span>
              <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-warning transition-all duration-300"
                  style={{ width: `${breakdown?.percentage}%` }}
                />
              </div>
              <span className="text-sm text-muted-foreground w-12">
                {breakdown?.percentage}%
              </span>
            </div>
          ))}
        </div>
      </div>
      {/* Testimonial Carousel */}
      <div className="relative">
        <div className="bg-background rounded-lg p-6 border border-border">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 rounded-full overflow-hidden bg-muted flex-shrink-0">
              <Image
                src={testimonials?.[currentTestimonial]?.avatar}
                alt={testimonials?.[currentTestimonial]?.avatarAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-3">
                <h4 className="font-medium text-foreground">
                  {testimonials?.[currentTestimonial]?.name}
                </h4>
                <div className="flex space-x-1">
                  {renderStars(testimonials?.[currentTestimonial]?.rating)}
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-3">
                "{testimonials?.[currentTestimonial]?.review}"
              </p>
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <span>{testimonials?.[currentTestimonial]?.date}</span>
                <span>•</span>
                <span>{testimonials?.[currentTestimonial]?.courseProgress}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Controls */}
        {testimonials?.length > 1 && (
          <div className="flex items-center justify-between mt-4">
            <Button
              variant="outline"
              size="sm"
              iconName="ChevronLeft"
              iconPosition="left"
              onClick={prevTestimonial}
            >
              Previous
            </Button>
            
            <div className="flex space-x-2">
              {testimonials?.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-2 h-2 rounded-full transition-wellness ${
                    index === currentTestimonial ? 'bg-primary' : 'bg-muted-foreground'
                  }`}
                />
              ))}
            </div>
            
            <Button
              variant="outline"
              size="sm"
              iconName="ChevronRight"
              iconPosition="right"
              onClick={nextTestimonial}
            >
              Next
            </Button>
          </div>
        )}
      </div>
      {/* Additional Reviews Grid (Mobile Hidden) */}
      <div className="hidden lg:grid lg:grid-cols-2 gap-4 mt-6">
        {testimonials?.slice(1, 5)?.map((testimonial, index) => (
          <div key={index} className="bg-background rounded-lg p-4 border border-border">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-8 h-8 rounded-full overflow-hidden bg-muted">
                <Image
                  src={testimonial?.avatar}
                  alt={testimonial?.avatarAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h5 className="font-medium text-foreground text-sm">{testimonial?.name}</h5>
                <div className="flex space-x-1">
                  {renderStars(testimonial?.rating)}
                </div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              "{testimonial?.review?.substring(0, 120)}..."
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentTestimonials;