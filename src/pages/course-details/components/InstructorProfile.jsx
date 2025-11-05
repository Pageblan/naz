import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InstructorProfile = ({ instructor }) => {
  return (
    <div className="bg-card rounded-lg shadow-wellness p-6">
      <h2 className="text-2xl font-heading font-semibold text-foreground mb-6">
        Meet Your Instructor
      </h2>
      <div className="flex flex-col sm:flex-row gap-6">
        {/* Instructor Avatar & Basic Info */}
        <div className="flex-shrink-0">
          <div className="w-24 h-24 rounded-full overflow-hidden bg-muted mb-4">
            <Image
              src={instructor?.avatar}
              alt={instructor?.avatarAlt}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-center sm:text-left">
            <h3 className="text-xl font-heading font-semibold text-foreground">
              {instructor?.name}
            </h3>
            <p className="text-muted-foreground mb-3">{instructor?.title}</p>
            
            {/* Instructor Stats */}
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-center sm:justify-start space-x-2">
                <Icon name="Star" size={16} className="text-warning" />
                <span className="text-foreground">{instructor?.rating} instructor rating</span>
              </div>
              <div className="flex items-center justify-center sm:justify-start space-x-2">
                <Icon name="Users" size={16} className="text-muted-foreground" />
                <span className="text-foreground">{instructor?.studentCount} students</span>
              </div>
              <div className="flex items-center justify-center sm:justify-start space-x-2">
                <Icon name="BookOpen" size={16} className="text-muted-foreground" />
                <span className="text-foreground">{instructor?.courseCount} courses</span>
              </div>
            </div>
          </div>
        </div>

        {/* Instructor Bio & Details */}
        <div className="flex-1">
          <div className="mb-6">
            <h4 className="font-medium text-foreground mb-3">About</h4>
            <p className="text-muted-foreground leading-relaxed mb-4">
              {instructor?.bio}
            </p>
            <p className="text-muted-foreground leading-relaxed">
              {instructor?.experience}
            </p>
          </div>

          {/* Credentials & Certifications */}
          <div className="mb-6">
            <h4 className="font-medium text-foreground mb-3">Credentials & Certifications</h4>
            <ul className="space-y-2">
              {instructor?.credentials?.map((credential, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <Icon name="Award" size={16} className="text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{credential}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Specializations */}
          <div className="mb-6">
            <h4 className="font-medium text-foreground mb-3">Specializations</h4>
            <div className="flex flex-wrap gap-2">
              {instructor?.specializations?.map((specialization, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary"
                >
                  {specialization}
                </span>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div className="flex space-x-3">
            {instructor?.socialLinks?.map((link, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                iconName={link?.platform}
                iconPosition="left"
                onClick={() => window.open(link?.url, '_blank')}
              >
                {link?.platform}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstructorProfile;