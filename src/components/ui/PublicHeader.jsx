import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const PublicHeader = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location?.pathname === path;

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-border shadow-wellness">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 hover:opacity-80 transition-wellness">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-primary-foreground"
              >
                <path
                  d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z"
                  fill="currentColor"
                />
                <path
                  d="M19 15L19.5 17.5L22 18L19.5 18.5L19 21L18.5 18.5L16 18L18.5 17.5L19 15Z"
                  fill="currentColor"
                />
                <path
                  d="M5 9L5.5 11.5L8 12L5.5 12.5L5 15L4.5 12.5L2 12L4.5 11.5L5 9Z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-semibold text-lg text-foreground">
                Nazbeth
              </span>
              <span className="font-caption text-xs text-muted-foreground -mt-1">
                Wellness
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/course-catalog"
              className={`font-body font-medium transition-wellness px-3 py-2 rounded-md ${
                isActive('/course-catalog')
                  ? 'text-primary bg-primary/10' :'text-foreground hover:text-primary hover:bg-primary/5'
              }`}
            >
              Courses
            </Link>
            <Link
              to="/course-details"
              className={`font-body font-medium transition-wellness px-3 py-2 rounded-md ${
                isActive('/course-details')
                  ? 'text-primary bg-primary/10' :'text-foreground hover:text-primary hover:bg-primary/5'
              }`}
            >
              About
            </Link>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/user-login"
              className="font-body font-medium text-foreground hover:text-primary transition-wellness"
            >
              Sign In
            </Link>
            <Button
              variant="default"
              size="sm"
              onClick={() => window.location.href = '/user-login'}
              className="shadow-wellness"
            >
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-md text-foreground hover:text-primary hover:bg-primary/5 transition-wellness"
            aria-label="Toggle mobile menu"
          >
            <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={24} />
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-background border-t border-border animate-slide-in-from-top">
            <div className="px-4 py-4 space-y-3">
              <Link
                to="/course-catalog"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block font-body font-medium px-3 py-2 rounded-md transition-wellness ${
                  isActive('/course-catalog')
                    ? 'text-primary bg-primary/10' :'text-foreground hover:text-primary hover:bg-primary/5'
                }`}
              >
                Courses
              </Link>
              <Link
                to="/course-details"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block font-body font-medium px-3 py-2 rounded-md transition-wellness ${
                  isActive('/course-details')
                    ? 'text-primary bg-primary/10' :'text-foreground hover:text-primary hover:bg-primary/5'
                }`}
              >
                About
              </Link>
              <div className="pt-3 border-t border-border space-y-3">
                <Link
                  to="/user-login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block font-body font-medium text-foreground hover:text-primary transition-wellness px-3 py-2"
                >
                  Sign In
                </Link>
                <Button
                  variant="default"
                  size="sm"
                  fullWidth
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    window.location.href = '/user-login';
                  }}
                  className="shadow-wellness"
                >
                  Get Started
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default PublicHeader;