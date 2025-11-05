import React, { useState, useEffect } from 'react';
import PublicHeader from '../../components/ui/PublicHeader';
import NavigationBreadcrumbs from '../../components/ui/NavigationBreadcrumbs';
import FilterPanel from './components/FilterPanel';
import SearchAndSort from './components/SearchAndSort';
import FeaturedCourses from './components/FeaturedCourses';
import CourseGrid from './components/CourseGrid';
import Icon from '../../components/AppIcon';

const CourseCatalog = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('relevance');
  const [viewMode, setViewMode] = useState('grid');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    category: "All Categories",
    difficulty: "All Levels",
    duration: "all",
    priceRange: { min: 0, max: 500 },
    rating: 0
  });

  // Mock course data
  const allCourses = [
  {
    id: 1,
    title: "Mindful Meditation Mastery",
    instructor: "Dr. Sarah Chen",
    category: "Mindfulness & Meditation",
    description: "Learn the fundamentals of mindfulness meditation with guided practices and expert techniques for stress reduction and mental clarity.",
    image: "https://images.unsplash.com/photo-1694540612352-d00912930156",
    imageAlt: "Peaceful woman sitting cross-legged in meditation pose on wooden deck surrounded by lush green plants",
    price: 89.99,
    originalPrice: 129.99,
    duration: 240,
    lessonCount: 12,
    difficulty: "Beginner",
    rating: 4.8,
    reviewCount: 324,
    enrollmentCount: 1250,
    featured: true
  },
  {
    id: 2,
    title: "Plant-Based Nutrition Fundamentals",
    instructor: "Chef Maria Rodriguez",
    category: "Nutrition & Diet",
    description: "Discover the power of plant-based eating with comprehensive meal planning, nutritional science, and delicious recipe collections.",
    image: "https://images.unsplash.com/photo-1610348718584-07f43528231d",
    imageAlt: "Colorful array of fresh vegetables and fruits arranged on rustic wooden cutting board with herbs",
    price: 67.50,
    duration: 180,
    lessonCount: 8,
    difficulty: "Beginner",
    rating: 4.6,
    reviewCount: 189,
    enrollmentCount: 890,
    featured: true
  },
  {
    id: 3,
    title: "Yoga Flow for Flexibility",
    instructor: "Priya Sharma",
    category: "Yoga & Movement",
    description: "Build strength and flexibility through dynamic yoga sequences designed for all levels with modifications and progressions.",
    image: "https://images.unsplash.com/photo-1518310952931-b1de897abd40",
    imageAlt: "Group of people practicing yoga poses on purple mats in bright studio with natural lighting",
    price: 45.00,
    duration: 150,
    lessonCount: 10,
    difficulty: "Intermediate",
    rating: 4.7,
    reviewCount: 267,
    enrollmentCount: 1450,
    featured: true
  },
  {
    id: 4,
    title: "Stress Management Techniques",
    instructor: "Dr. Michael Thompson",
    category: "Mental Health",
    description: "Evidence-based strategies for managing stress, anxiety, and overwhelm in daily life with practical tools and exercises.",
    image: "https://images.unsplash.com/photo-1655742846709-ab221ee5d54b",
    imageAlt: "Calm businessman in white shirt taking deep breath with eyes closed in modern office setting",
    price: 75.00,
    duration: 200,
    lessonCount: 9,
    difficulty: "Beginner",
    rating: 4.5,
    reviewCount: 156,
    enrollmentCount: 678
  },
  {
    id: 5,
    title: "HIIT Fitness Bootcamp",
    instructor: "Jake Williams",
    category: "Fitness & Exercise",
    description: "High-intensity interval training workouts that can be done anywhere with minimal equipment for maximum results.",
    image: "https://images.unsplash.com/photo-1731325632689-7ecab02d39f3",
    imageAlt: "Athletic woman in black workout clothes doing push-ups on exercise mat in modern gym",
    price: 55.00,
    duration: 120,
    lessonCount: 15,
    difficulty: "Advanced",
    rating: 4.4,
    reviewCount: 203,
    enrollmentCount: 934
  },
  {
    id: 6,
    title: "Sleep Optimization Program",
    instructor: "Dr. Lisa Park",
    category: "Sleep & Recovery",
    description: "Comprehensive sleep hygiene program with science-backed techniques for better rest and recovery.",
    image: "https://images.unsplash.com/photo-1722650362318-e3a06172ec11",
    imageAlt: "Peaceful bedroom with white bedding and soft morning light streaming through window",
    price: 82.00,
    duration: 160,
    lessonCount: 7,
    difficulty: "Beginner",
    rating: 4.6,
    reviewCount: 142,
    enrollmentCount: 567
  },
  {
    id: 7,
    title: "Advanced Breathwork Mastery",
    instructor: "Elena Vasquez",
    category: "Mindfulness & Meditation",
    description: "Deep dive into advanced breathing techniques for enhanced performance, emotional regulation, and spiritual growth.",
    image: "https://images.unsplash.com/photo-1500991870389-135cb9960ff0",
    imageAlt: "Serene woman with eyes closed practicing breathing exercise in peaceful outdoor garden setting",
    price: 95.00,
    duration: 300,
    lessonCount: 14,
    difficulty: "Advanced",
    rating: 4.9,
    reviewCount: 89,
    enrollmentCount: 345
  },
  {
    id: 8,
    title: "Holistic Wellness Foundation",
    instructor: "Dr. Amanda Foster",
    category: "Mental Health",
    description: "Comprehensive approach to wellness covering mind, body, and spirit with practical daily practices and lifestyle changes.",
    image: "https://images.unsplash.com/photo-1629245442732-d0ca701111bb",
    imageAlt: "Wellness items including essential oils, crystals, and plants arranged on white marble surface",
    price: 120.00,
    originalPrice: 150.00,
    duration: 360,
    lessonCount: 18,
    difficulty: "Intermediate",
    rating: 4.7,
    reviewCount: 278,
    enrollmentCount: 823
  }];


  const [filteredCourses, setFilteredCourses] = useState(allCourses);

  // Filter and search logic
  useEffect(() => {
    let filtered = [...allCourses];

    // Apply search filter
    if (searchQuery?.trim()) {
      filtered = filtered?.filter((course) =>
      course?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
      course?.instructor?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
      course?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
      course?.category?.toLowerCase()?.includes(searchQuery?.toLowerCase())
      );
    }

    // Apply category filter
    if (filters?.category !== "All Categories") {
      filtered = filtered?.filter((course) => course?.category === filters?.category);
    }

    // Apply difficulty filter
    if (filters?.difficulty !== "All Levels") {
      filtered = filtered?.filter((course) => course?.difficulty === filters?.difficulty);
    }

    // Apply price range filter
    filtered = filtered?.filter((course) =>
    course?.price >= filters?.priceRange?.min && course?.price <= filters?.priceRange?.max
    );

    // Apply duration filter
    if (filters?.duration !== "all") {
      const [min, max] = filters?.duration?.split('-')?.map(Number);
      if (max) {
        filtered = filtered?.filter((course) => course?.duration >= min && course?.duration <= max);
      } else {
        filtered = filtered?.filter((course) => course?.duration >= min);
      }
    }

    // Apply rating filter
    if (filters?.rating > 0) {
      filtered = filtered?.filter((course) => course?.rating >= filters?.rating);
    }

    // Apply sorting
    switch (sortBy) {
      case 'newest':
        filtered?.sort((a, b) => b?.id - a?.id);
        break;
      case 'price-low':
        filtered?.sort((a, b) => a?.price - b?.price);
        break;
      case 'price-high':
        filtered?.sort((a, b) => b?.price - a?.price);
        break;
      case 'rating':
        filtered?.sort((a, b) => b?.rating - a?.rating);
        break;
      case 'popular':
        filtered?.sort((a, b) => b?.enrollmentCount - a?.enrollmentCount);
        break;
      default:
        // Keep original order for relevance
        break;
    }

    setFilteredCourses(filtered);
  }, [searchQuery, filters, sortBy]);

  const handleEnrollNow = (course) => {
    console.log('Enrolling in course:', course?.title);
    // Handle enrollment logic here
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const toggleFilterPanel = () => {
    setIsFilterOpen(!isFilterOpen);
  };

  const featuredCourses = allCourses?.filter((course) => course?.featured);
  const regularCourses = filteredCourses?.filter((course) => !course?.featured || searchQuery?.trim() || filters?.category !== "All Categories");

  return (
    <div className="min-h-screen bg-background animate-fade-in">
      <PublicHeader />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Breadcrumbs */}
          <div className="fade-in-up">
            <NavigationBreadcrumbs />
          </div>

          {/* Page Header */}
          <div className="mb-8 fade-in-up animate-delay-100">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center hover-lift transition-wellness shadow-wellness">
                <Icon name="BookOpen" size={24} className="text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-heading font-bold text-3xl text-foreground">Course Catalog</h1>
                <p className="text-muted-foreground">Discover wellness courses to transform your life</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filter Panel */}
            <div className="fade-in-left animate-delay-200">
              <FilterPanel
                filters={filters}
                onFiltersChange={handleFiltersChange}
                isOpen={isFilterOpen}
                onToggle={toggleFilterPanel} />
            </div>

            {/* Main Content */}
            <div className="flex-1 fade-in-right animate-delay-300">
              {/* Search and Sort */}
              <SearchAndSort
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                sortBy={sortBy}
                onSortChange={setSortBy}
                resultsCount={filteredCourses?.length}
                onViewToggle={setViewMode}
                viewMode={viewMode} />


              {/* Featured Courses - Only show when no filters applied */}
              {!searchQuery?.trim() && filters?.category === "All Categories" &&
              <div className="animate-slide-up">
                <FeaturedCourses
                  courses={featuredCourses}
                  onEnrollNow={handleEnrollNow} />
              </div>

              }

              {/* All Courses Section */}
              <div className="animate-slide-up animate-delay-100">
                {!searchQuery?.trim() && filters?.category === "All Categories" &&
                <div className="flex items-center space-x-3 mb-6">
                    <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center hover-lift transition-wellness shadow-wellness">
                      <Icon name="Grid3X3" size={20} className="text-secondary-foreground" />
                    </div>
                    <div>
                      <h2 className="font-heading font-bold text-2xl text-foreground">All Courses</h2>
                      <p className="text-muted-foreground">Browse our complete collection</p>
                    </div>
                  </div>
                }

                <CourseGrid
                  courses={regularCourses}
                  onEnrollNow={handleEnrollNow}
                  viewMode={viewMode}
                  loading={loading} />

              </div>
            </div>
          </div>
        </div>
      </main>
    </div>);

};

export default CourseCatalog;