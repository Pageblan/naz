import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import UserLogin from './pages/user-login';
import AdminDashboard from './pages/admin-dashboard';
import LessonPlayer from './pages/lesson-player';
import UserDashboard from './pages/user-dashboard';
import CourseCatalog from './pages/course-catalog';
import CourseDetails from './pages/course-details';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<CourseCatalog />} />
        <Route path="/user-login" element={<UserLogin />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/lesson-player" element={<LessonPlayer />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/course-catalog" element={<CourseCatalog />} />
        <Route path="/course-details" element={<CourseDetails />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
