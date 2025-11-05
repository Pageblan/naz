import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustIndicators = () => {
  const securityFeatures = [
    {
      icon: 'Shield',
      title: 'SSL Encrypted',
      description: 'Your data is protected with 256-bit encryption'
    },
    {
      icon: 'Lock',
      title: 'Secure Login',
      description: 'Multi-factor authentication available'
    },
    {
      icon: 'Eye',
      title: 'Privacy First',
      description: 'We never share your personal information'
    }
  ];

  const paymentProviders = [
    {
      name: 'Stripe',
      logo: (
        <svg width="60" height="25" viewBox="0 0 60 25" fill="none" className="opacity-60">
          <path
            d="M59.5 12.5c0 6.904-5.596 12.5-12.5 12.5S34.5 19.404 34.5 12.5 40.096 0 47 0s12.5 5.596 12.5 12.5z"
            fill="#635BFF"
          />
          <path
            d="M47 7.5c-2.761 0-5 2.239-5 5s2.239 5 5 5 5-2.239 5-5-2.239-5-5-5z"
            fill="white"
          />
        </svg>
      )
    },
    {
      name: 'Flutterwave',
      logo: (
        <svg width="60" height="25" viewBox="0 0 60 25" fill="none" className="opacity-60">
          <rect width="60" height="25" rx="4" fill="#F5A623"/>
          <text x="30" y="16" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">
            FLW
          </text>
        </svg>
      )
    }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto mt-12">
      {/* Security Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {securityFeatures?.map((feature, index) => (
          <div key={index} className="flex items-center space-x-3 p-4 bg-card/50 rounded-lg border border-border/50">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
              <Icon name={feature?.icon} size={20} className="text-primary" />
            </div>
            <div>
              <h3 className="font-heading font-medium text-foreground text-sm">
                {feature?.title}
              </h3>
              <p className="font-body text-xs text-muted-foreground">
                {feature?.description}
              </p>
            </div>
          </div>
        ))}
      </div>
      {/* Payment Providers */}
      <div className="text-center">
        <p className="font-body text-sm text-muted-foreground mb-4">
          Trusted by thousands of wellness professionals worldwide
        </p>
        <div className="flex items-center justify-center space-x-8">
          <span className="font-body text-xs text-muted-foreground">Secured by:</span>
          {paymentProviders?.map((provider, index) => (
            <div key={index} className="flex items-center">
              {provider?.logo}
            </div>
          ))}
          <div className="flex items-center space-x-1">
            <Icon name="Shield" size={16} className="text-success" />
            <span className="font-body text-xs text-muted-foreground">SSL</span>
          </div>
        </div>
      </div>
      {/* Testimonial */}
      <div className="mt-8 text-center bg-muted/30 rounded-lg p-6 border border-border/50">
        <div className="flex justify-center mb-3">
          {[...Array(5)]?.map((_, i) => (
            <Icon key={i} name="Star" size={16} className="text-warning fill-current" />
          ))}
        </div>
        <blockquote className="font-body text-sm text-muted-foreground italic mb-2">
          "Nazbeth Wellness has transformed my approach to self-care. The structured courses and progress tracking keep me motivated every day."
        </blockquote>
        <cite className="font-body text-xs text-muted-foreground">
          — Sarah M., Wellness Coach
        </cite>
      </div>
    </div>
  );
};

export default TrustIndicators;