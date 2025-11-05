import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const AdminNavigation = ({ user = { name: 'Admin User', avatar: null } }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location?.pathname === path;

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleProfileMenu = () => {
    setIsProfileMenuOpen(!isProfileMenuOpen);
  };

  const handleLogout = () => {
    // Handle logout logic
    console.log('Admin logging out...');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-border shadow-wellness">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link to="/admin-dashboard" className="flex items-center space-x-3 hover:opacity-80 transition-wellness">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-accent-foreground"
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
                Nazbeth Admin
              </span>
              <span className="font-caption text-xs text-muted-foreground -mt-1">
                Wellness Platform
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/admin-dashboard"
              className={`font-body font-medium transition-wellness px-3 py-2 rounded-md ${
                isActive('/admin-dashboard')
                  ? 'text-accent bg-accent/10' :'text-foreground hover:text-accent hover:bg-accent/5'
              }`}
            >
              Dashboard
            </Link>
            <Link
              to="/admin-dashboard"
              className={`font-body font-medium transition-wellness px-3 py-2 rounded-md ${
                location?.pathname?.includes('/users')
                  ? 'text-accent bg-accent/10' :'text-foreground hover:text-accent hover:bg-accent/5'
              }`}
            >
              Users
            </Link>
            <Link
              to="/admin-dashboard"
              className={`font-body font-medium transition-wellness px-3 py-2 rounded-md ${
                location?.pathname?.includes('/courses')
                  ? 'text-accent bg-accent/10' :'text-foreground hover:text-accent hover:bg-accent/5'
              }`}
            >
              Courses
            </Link>
            <Link
              to="/admin-dashboard"
              className={`font-body font-medium transition-wellness px-3 py-2 rounded-md ${
                location?.pathname?.includes('/analytics')
                  ? 'text-accent bg-accent/10' :'text-foreground hover:text-accent hover:bg-accent/5'
              }`}
            >
              Analytics
            </Link>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              iconName="Bell"
              iconPosition="left"
              className="relative"
            >
              Notifications
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-warning rounded-full"></span>
            </Button>

            <div className="relative">
              <button
                onClick={toggleProfileMenu}
                className="flex items-center space-x-2 p-2 rounded-md hover:bg-accent/5 transition-wellness"
              >
                <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center">
                  {user?.avatar ? (
                    <img
                      src={user?.avatar}
                      alt={user?.name}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                  ) : (
                    <Icon name="Shield" size={16} className="text-accent" />
                  )}
                </div>
                <span className="font-body font-medium text-foreground">
                  {user?.name?.split(' ')?.[0]}
                </span>
                <Icon name="ChevronDown" size={16} className="text-muted-foreground" />
              </button>

              {/* Profile Dropdown */}
              {isProfileMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-popover border border-border rounded-md shadow-wellness-md animate-fade-in">
                  <div className="py-2">
                    <div className="px-4 py-2 border-b border-border">
                      <p className="font-body font-medium text-foreground">{user?.name}</p>
                      <p className="font-caption text-sm text-muted-foreground">Administrator</p>
                    </div>
                    <Link
                      to="/admin-dashboard"
                      onClick={() => setIsProfileMenuOpen(false)}
                      className="flex items-center px-4 py-2 text-foreground hover:bg-accent/5 transition-wellness"
                    >
                      <Icon name="User" size={16} className="mr-3" />
                      Profile
                    </Link>
                    <Link
                      to="/admin-dashboard"
                      onClick={() => setIsProfileMenuOpen(false)}
                      className="flex items-center px-4 py-2 text-foreground hover:bg-accent/5 transition-wellness"
                    >
                      <Icon name="Settings" size={16} className="mr-3" />
                      Settings
                    </Link>
                    <Link
                      to="/admin-dashboard"
                      onClick={() => setIsProfileMenuOpen(false)}
                      className="flex items-center px-4 py-2 text-foreground hover:bg-accent/5 transition-wellness"
                    >
                      <Icon name="HelpCircle" size={16} className="mr-3" />
                      Support
                    </Link>
                    <button
                      onClick={() => {
                        setIsProfileMenuOpen(false);
                        handleLogout();
                      }}
                      className="flex items-center w-full px-4 py-2 text-foreground hover:bg-accent/5 transition-wellness"
                    >
                      <Icon name="LogOut" size={16} className="mr-3" />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-md text-foreground hover:text-accent hover:bg-accent/5 transition-wellness"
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
                to="/admin-dashboard"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block font-body font-medium px-3 py-2 rounded-md transition-wellness ${
                  isActive('/admin-dashboard')
                    ? 'text-accent bg-accent/10' :'text-foreground hover:text-accent hover:bg-accent/5'
                }`}
              >
                Dashboard
              </Link>
              <Link
                to="/admin-dashboard"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block font-body font-medium px-3 py-2 rounded-md transition-wellness ${
                  location?.pathname?.includes('/users')
                    ? 'text-accent bg-accent/10' :'text-foreground hover:text-accent hover:bg-accent/5'
                }`}
              >
                Users
              </Link>
              <Link
                to="/admin-dashboard"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block font-body font-medium px-3 py-2 rounded-md transition-wellness ${
                  location?.pathname?.includes('/courses')
                    ? 'text-accent bg-accent/10' :'text-foreground hover:text-accent hover:bg-accent/5'
                }`}
              >
                Courses
              </Link>
              <Link
                to="/admin-dashboard"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block font-body font-medium px-3 py-2 rounded-md transition-wellness ${
                  location?.pathname?.includes('/analytics')
                    ? 'text-accent bg-accent/10' :'text-foreground hover:text-accent hover:bg-accent/5'
                }`}
              >
                Analytics
              </Link>
              
              <div className="pt-3 border-t border-border space-y-3">
                <Button
                  variant="outline"
                  size="sm"
                  fullWidth
                  iconName="Bell"
                  iconPosition="left"
                  className="relative justify-start"
                >
                  Notifications
                  <span className="absolute top-2 right-2 w-2 h-2 bg-warning rounded-full"></span>
                </Button>
                
                <div className="flex items-center px-3 py-2">
                  <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center mr-3">
                    {user?.avatar ? (
                      <img
                        src={user?.avatar}
                        alt={user?.name}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                    ) : (
                      <Icon name="Shield" size={16} className="text-accent" />
                    )}
                  </div>
                  <div>
                    <p className="font-body font-medium text-foreground">{user?.name}</p>
                    <p className="font-caption text-sm text-muted-foreground">Administrator</p>
                  </div>
                </div>
                
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    handleLogout();
                  }}
                  className="flex items-center w-full px-3 py-2 text-foreground hover:text-accent hover:bg-accent/5 transition-wellness rounded-md"
                >
                  <Icon name="LogOut" size={16} className="mr-3" />
                  Sign Out
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default AdminNavigation;