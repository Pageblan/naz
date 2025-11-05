import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const NavigationBreadcrumbs = ({ 
  customBreadcrumbs = null,
  courseTitle = null,
  lessonTitle = null,
  showProgress = false,
  currentStep = 0,
  totalSteps = 0
}) => {
  const location = useLocation();

  const generateBreadcrumbs = () => {
    if (customBreadcrumbs) {
      return customBreadcrumbs;
    }

    const pathSegments = location?.pathname?.split('/')?.filter(Boolean);
    const breadcrumbs = [{ label: 'Home', path: '/', icon: 'Home' }];

    // Route-specific breadcrumb generation
    switch (location?.pathname) {
      case '/course-catalog':
        breadcrumbs?.push({ label: 'Courses', path: '/course-catalog', icon: 'BookOpen' });
        break;
      
      case '/course-details':
        breadcrumbs?.push(
          { label: 'Courses', path: '/course-catalog', icon: 'BookOpen' },
          { label: courseTitle || 'Course Details', path: '/course-details', icon: 'Info' }
        );
        break;
      
      case '/user-dashboard':
        breadcrumbs?.push({ label: 'Dashboard', path: '/user-dashboard', icon: 'LayoutDashboard' });
        break;
      
      case '/lesson-player':
        breadcrumbs?.push(
          { label: 'Dashboard', path: '/user-dashboard', icon: 'LayoutDashboard' },
          { label: courseTitle || 'Course', path: '/course-details', icon: 'BookOpen' },
          { label: lessonTitle || 'Lesson', path: '/lesson-player', icon: 'Play' }
        );
        break;
      
      case '/admin-dashboard':
        breadcrumbs?.push({ label: 'Admin Dashboard', path: '/admin-dashboard', icon: 'Shield' });
        break;
      
      default:
        // Dynamic breadcrumb generation for unknown routes
        pathSegments?.forEach((segment, index) => {
          const path = '/' + pathSegments?.slice(0, index + 1)?.join('/');
          const label = segment?.charAt(0)?.toUpperCase() + segment?.slice(1)?.replace('-', ' ');
          breadcrumbs?.push({ label, path, icon: 'ChevronRight' });
        });
    }

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  if (breadcrumbs?.length <= 1) {
    return null;
  }

  return (
    <nav className="flex items-center space-x-2 text-sm font-body mb-6" aria-label="Breadcrumb">
      <div className="flex items-center space-x-2">
        {breadcrumbs?.map((crumb, index) => (
          <React.Fragment key={crumb?.path}>
            {index > 0 && (
              <Icon 
                name="ChevronRight" 
                size={16} 
                className="text-muted-foreground flex-shrink-0" 
              />
            )}
            
            <div className="flex items-center space-x-1">
              {crumb?.icon && (
                <Icon 
                  name={crumb?.icon} 
                  size={16} 
                  className={`flex-shrink-0 ${
                    index === breadcrumbs?.length - 1 
                      ? 'text-primary' :'text-muted-foreground'
                  }`} 
                />
              )}
              
              {index === breadcrumbs?.length - 1 ? (
                <span className="text-primary font-medium">
                  {crumb?.label}
                </span>
              ) : (
                <Link
                  to={crumb?.path}
                  className="text-muted-foreground hover:text-primary transition-wellness"
                >
                  {crumb?.label}
                </Link>
              )}
            </div>
          </React.Fragment>
        ))}
      </div>
      {/* Progress Indicator for Lessons */}
      {showProgress && totalSteps > 0 && (
        <div className="flex items-center space-x-3 ml-6 pl-6 border-l border-border">
          <div className="flex items-center space-x-2">
            <Icon name="Target" size={16} className="text-primary" />
            <span className="text-muted-foreground font-mono text-xs">
              {currentStep} of {totalSteps}
            </span>
          </div>
          
          <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary transition-all duration-300 ease-out"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            />
          </div>
          
          <span className="text-primary font-mono text-xs font-medium">
            {Math.round((currentStep / totalSteps) * 100)}%
          </span>
        </div>
      )}
    </nav>
  );
};

export default NavigationBreadcrumbs;