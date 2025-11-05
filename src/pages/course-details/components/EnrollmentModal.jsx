import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const EnrollmentModal = ({ isOpen, onClose, course, onEnroll }) => {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('stripe');
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    fullName: '',
    agreeToTerms: false
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleEnrollment = async () => {
    if (!formData?.agreeToTerms) {
      alert('Please agree to the terms and conditions');
      return;
    }

    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      onEnroll();
      onClose();
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
      <div className="bg-card rounded-lg shadow-wellness-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-heading font-semibold text-foreground">
            Enroll in Course
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-md hover:bg-muted transition-wellness"
          >
            <Icon name="X" size={20} className="text-muted-foreground" />
          </button>
        </div>

        {/* Course Summary */}
        <div className="p-6 border-b border-border">
          <h3 className="font-medium text-foreground mb-2">{course?.title}</h3>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-heading font-bold text-foreground">
              ${course?.price}
            </span>
            {course?.originalPrice && (
              <span className="text-lg text-muted-foreground line-through">
                ${course?.originalPrice}
              </span>
            )}
          </div>
        </div>

        {/* Enrollment Form */}
        <div className="p-6 space-y-4">
          <Input
            label="Full Name"
            type="text"
            name="fullName"
            placeholder="Enter your full name"
            value={formData?.fullName}
            onChange={handleInputChange}
            required
          />

          <Input
            label="Email Address"
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData?.email}
            onChange={handleInputChange}
            required
          />

          {/* Payment Method Selection */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-3">
              Payment Method
            </label>
            <div className="space-y-2">
              <label className="flex items-center space-x-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50 transition-wellness">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="stripe"
                  checked={selectedPaymentMethod === 'stripe'}
                  onChange={(e) => setSelectedPaymentMethod(e?.target?.value)}
                  className="text-primary"
                />
                <div className="flex items-center space-x-2">
                  <Icon name="CreditCard" size={20} className="text-muted-foreground" />
                  <span className="text-foreground">Credit/Debit Card (Stripe)</span>
                </div>
              </label>
              
              <label className="flex items-center space-x-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50 transition-wellness">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="flutterwave"
                  checked={selectedPaymentMethod === 'flutterwave'}
                  onChange={(e) => setSelectedPaymentMethod(e?.target?.value)}
                  className="text-primary"
                />
                <div className="flex items-center space-x-2">
                  <Icon name="Smartphone" size={20} className="text-muted-foreground" />
                  <span className="text-foreground">Mobile Money (Flutterwave)</span>
                </div>
              </label>
            </div>
          </div>

          {/* Terms Agreement */}
          <label className="flex items-start space-x-3 cursor-pointer">
            <input
              type="checkbox"
              name="agreeToTerms"
              checked={formData?.agreeToTerms}
              onChange={handleInputChange}
              className="mt-1 text-primary"
            />
            <span className="text-sm text-muted-foreground">
              I agree to the{' '}
              <a href="#" className="text-primary hover:underline">
                Terms of Service
              </a>{' '}
              and{' '}
              <a href="#" className="text-primary hover:underline">
                Privacy Policy
              </a>
            </span>
          </label>

          {/* Security Notice */}
          <div className="bg-muted/50 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <Icon name="Shield" size={20} className="text-success mt-0.5" />
              <div>
                <h4 className="font-medium text-foreground text-sm">Secure Payment</h4>
                <p className="text-xs text-muted-foreground">
                  Your payment information is encrypted and secure. We never store your card details.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-border space-y-3">
          <Button
            variant="default"
            size="lg"
            fullWidth
            loading={isProcessing}
            onClick={handleEnrollment}
            iconName="CreditCard"
            iconPosition="left"
          >
            {isProcessing ? 'Processing...' : `Pay $${course?.price} & Enroll`}
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            fullWidth
            onClick={onClose}
          >
            Cancel
          </Button>
          
          <p className="text-xs text-muted-foreground text-center">
            30-day money-back guarantee • Instant access after payment
          </p>
        </div>
      </div>
    </div>
  );
};

export default EnrollmentModal;