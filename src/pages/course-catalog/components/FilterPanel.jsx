import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const FilterPanel = ({ filters, onFiltersChange, isOpen, onToggle }) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const categories = [
    "All Categories",
    "Mindfulness & Meditation",
    "Nutrition & Diet",
    "Fitness & Exercise",
    "Mental Health",
    "Sleep & Recovery",
    "Stress Management",
    "Yoga & Movement"
  ];

  const difficulties = ["All Levels", "Beginner", "Intermediate", "Advanced"];
  const durations = [
    { label: "Any Duration", value: "all" },
    { label: "Under 1 hour", value: "0-60" },
    { label: "1-3 hours", value: "60-180" },
    { label: "3-6 hours", value: "180-360" },
    { label: "6+ hours", value: "360+" }
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...localFilters, [key]: value };
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handlePriceChange = (type, value) => {
    const newPriceRange = { ...localFilters?.priceRange, [type]: value };
    const newFilters = { ...localFilters, priceRange: newPriceRange };
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const clearFilters = () => {
    const defaultFilters = {
      category: "All Categories",
      difficulty: "All Levels",
      duration: "all",
      priceRange: { min: 0, max: 500 },
      rating: 0
    };
    setLocalFilters(defaultFilters);
    onFiltersChange(defaultFilters);
  };

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Category Filter */}
      <div>
        <h3 className="font-heading font-semibold text-foreground mb-3">Category</h3>
        <div className="space-y-2">
          {categories?.map((category) => (
            <label key={category} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="category"
                value={category}
                checked={localFilters?.category === category}
                onChange={(e) => handleFilterChange('category', e?.target?.value)}
                className="w-4 h-4 text-primary border-border focus:ring-primary focus:ring-2"
              />
              <span className="text-sm text-foreground">{category}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="font-heading font-semibold text-foreground mb-3">Price Range</h3>
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Input
              type="number"
              placeholder="Min"
              value={localFilters?.priceRange?.min}
              onChange={(e) => handlePriceChange('min', parseInt(e?.target?.value) || 0)}
              className="flex-1"
            />
            <span className="text-muted-foreground">to</span>
            <Input
              type="number"
              placeholder="Max"
              value={localFilters?.priceRange?.max}
              onChange={(e) => handlePriceChange('max', parseInt(e?.target?.value) || 500)}
              className="flex-1"
            />
          </div>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>$0</span>
            <span>$500+</span>
          </div>
        </div>
      </div>

      {/* Duration Filter */}
      <div>
        <h3 className="font-heading font-semibold text-foreground mb-3">Duration</h3>
        <div className="space-y-2">
          {durations?.map((duration) => (
            <label key={duration?.value} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="duration"
                value={duration?.value}
                checked={localFilters?.duration === duration?.value}
                onChange={(e) => handleFilterChange('duration', e?.target?.value)}
                className="w-4 h-4 text-primary border-border focus:ring-primary focus:ring-2"
              />
              <span className="text-sm text-foreground">{duration?.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Difficulty Filter */}
      <div>
        <h3 className="font-heading font-semibold text-foreground mb-3">Difficulty</h3>
        <div className="space-y-2">
          {difficulties?.map((difficulty) => (
            <label key={difficulty} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="difficulty"
                value={difficulty}
                checked={localFilters?.difficulty === difficulty}
                onChange={(e) => handleFilterChange('difficulty', e?.target?.value)}
                className="w-4 h-4 text-primary border-border focus:ring-primary focus:ring-2"
              />
              <span className="text-sm text-foreground">{difficulty}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Rating Filter */}
      <div>
        <h3 className="font-heading font-semibold text-foreground mb-3">Minimum Rating</h3>
        <div className="space-y-2">
          {[4, 3, 2, 1]?.map((rating) => (
            <label key={rating} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="rating"
                value={rating}
                checked={localFilters?.rating === rating}
                onChange={(e) => handleFilterChange('rating', parseInt(e?.target?.value))}
                className="w-4 h-4 text-primary border-border focus:ring-primary focus:ring-2"
              />
              <div className="flex items-center space-x-1">
                {[...Array(5)]?.map((_, i) => (
                  <Icon
                    key={i}
                    name="Star"
                    size={14}
                    className={i < rating ? "text-warning fill-current" : "text-muted-foreground"}
                  />
                ))}
                <span className="text-sm text-foreground ml-1">& up</span>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Clear Filters */}
      <Button
        variant="outline"
        fullWidth
        onClick={clearFilters}
        iconName="X"
        iconPosition="left"
      >
        Clear All Filters
      </Button>
    </div>
  );

  return (
    <>
      {/* Desktop Filter Panel */}
      <div className="hidden lg:block w-80 bg-card border border-border rounded-lg p-6 h-fit sticky top-24">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-heading font-semibold text-lg text-foreground">Filters</h2>
          <Icon name="Filter" size={20} className="text-primary" />
        </div>
        <FilterContent />
      </div>

      {/* Mobile Filter Button */}
      <div className="lg:hidden">
        <Button
          variant="outline"
          onClick={onToggle}
          iconName="Filter"
          iconPosition="left"
          className="mb-4"
        >
          Filters
        </Button>

        {/* Mobile Filter Overlay */}
        {isOpen && (
          <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm">
            <div className="fixed inset-y-0 left-0 w-80 bg-card border-r border-border shadow-wellness-lg overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-heading font-semibold text-lg text-foreground">Filters</h2>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={onToggle}
                    iconName="X"
                  />
                </div>
                <FilterContent />
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default FilterPanel;