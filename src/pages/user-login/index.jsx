import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PublicHeader from '../../components/ui/PublicHeader';
import LoginForm from './components/LoginForm';
import SocialLogin from './components/SocialLogin';
import TrustIndicators from './components/TrustIndicators';
import Icon from '../../components/AppIcon';

const UserLogin = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already authenticated
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (isAuthenticated === 'true') {
      navigate('/user-dashboard');
    }

    // Set page title
    document.title = 'Sign In - Nazbeth Wellness';
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background">
      <PublicHeader />
      {/* Main Content */}
      <main className="pt-16">
        <div className="min-h-[calc(100vh-4rem)] flex flex-col">
          {/* Hero Section */}
          <div className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Left Column - Login Form */}
                <div className="order-2 lg:order-1">
                  <LoginForm />
                  <SocialLogin />
                </div>

                {/* Right Column - Welcome Content */}
                <div className="order-1 lg:order-2 text-center lg:text-left">
                  <div className="mb-8">
                    <h2 className="text-3xl lg:text-4xl font-heading font-semibold text-foreground mb-4">
                      Continue Your Wellness Journey
                    </h2>
                    <p className="text-lg text-muted-foreground font-body mb-6">
                      Access your personalized courses, track your progress, and unlock new lessons as you grow on your path to wellness.
                    </p>
                  </div>

                  {/* Features Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                    <div className="bg-card/50 rounded-lg p-4 border border-border/50">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-3 mx-auto lg:mx-0">
                        <Icon name="BookOpen" size={24} className="text-primary" />
                      </div>
                      <h3 className="font-heading font-medium text-foreground mb-2">
                        Structured Learning
                      </h3>
                      <p className="font-body text-sm text-muted-foreground">
                        Time-gated lessons ensure steady progress and lasting habit formation
                      </p>
                    </div>

                    <div className="bg-card/50 rounded-lg p-4 border border-border/50">
                      <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-3 mx-auto lg:mx-0">
                        <Icon name="Target" size={24} className="text-secondary" />
                      </div>
                      <h3 className="font-heading font-medium text-foreground mb-2">
                        Progress Tracking
                      </h3>
                      <p className="font-body text-sm text-muted-foreground">
                        Visual progress indicators and completion certificates
                      </p>
                    </div>

                    <div className="bg-card/50 rounded-lg p-4 border border-border/50">
                      <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-3 mx-auto lg:mx-0">
                        <Icon name="Users" size={24} className="text-accent" />
                      </div>
                      <h3 className="font-heading font-medium text-foreground mb-2">
                        Expert Guidance
                      </h3>
                      <p className="font-body text-sm text-muted-foreground">
                        Learn from certified wellness professionals and coaches
                      </p>
                    </div>

                    <div className="bg-card/50 rounded-lg p-4 border border-border/50">
                      <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center mb-3 mx-auto lg:mx-0">
                        <Icon name="Smartphone" size={24} className="text-success" />
                      </div>
                      <h3 className="font-heading font-medium text-foreground mb-2">
                        Mobile Access
                      </h3>
                      <p className="font-body text-sm text-muted-foreground">
                        Learn anywhere with responsive design and offline capabilities
                      </p>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-heading font-semibold text-primary mb-1">
                        10K+
                      </div>
                      <div className="font-body text-sm text-muted-foreground">
                        Active Learners
                      </div>
                    </div>
                    <div>
                      <div className="text-2xl font-heading font-semibold text-secondary mb-1">
                        50+
                      </div>
                      <div className="font-body text-sm text-muted-foreground">
                        Expert Courses
                      </div>
                    </div>
                    <div>
                      <div className="text-2xl font-heading font-semibold text-accent mb-1">
                        95%
                      </div>
                      <div className="font-body text-sm text-muted-foreground">
                        Completion Rate
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Trust Indicators Section */}
          <div className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/20">
            <div className="max-w-7xl mx-auto">
              <TrustIndicators />
            </div>
          </div>

          {/* Footer */}
          <footer className="bg-card border-t border-border py-8 px-4 sm:px-6 lg:px-8 mt-auto">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="flex items-center space-x-4 mb-4 md:mb-0">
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
                  <span className="font-heading font-semibold text-foreground">
                    Nazbeth Wellness
                  </span>
                </div>
                
                <div className="flex items-center space-x-6 text-sm text-muted-foreground font-body">
                  <button className="hover:text-primary transition-wellness">
                    Privacy Policy
                  </button>
                  <button className="hover:text-primary transition-wellness">
                    Terms of Service
                  </button>
                  <button className="hover:text-primary transition-wellness">
                    Support
                  </button>
                </div>
                
                <div className="text-sm text-muted-foreground font-body mt-4 md:mt-0">
                  © {new Date()?.getFullYear()} Nazbeth Wellness. All rights reserved.
                </div>
              </div>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default UserLogin;