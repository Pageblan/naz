import React, { useState } from 'react';

import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const EnrollmentTable = () => {
  const [selectedEnrollments, setSelectedEnrollments] = useState([]);

  const enrollments = [
  {
    id: 1,
    user: {
      name: "Sarah Johnson",
      email: "sarah.johnson@email.com",
      avatar: "https://images.unsplash.com/photo-1684262855358-88f296a2cfc2",
      avatarAlt: "Professional headshot of blonde woman in white blazer smiling at camera"
    },
    course: {
      title: "Mindful Meditation Mastery",
      level: "Beginner"
    },
    enrolledDate: "2025-10-28",
    paymentStatus: "completed",
    progress: 65,
    lastActivity: "2025-11-02",
    amount: "$149.00"
  },
  {
    id: 2,
    user: {
      name: "Michael Chen",
      email: "michael.chen@email.com",
      avatar: "https://images.unsplash.com/photo-1659323593305-ad05297db6a2",
      avatarAlt: "Professional headshot of Asian man in navy suit with confident smile"
    },
    course: {
      title: "Stress Management Fundamentals",
      level: "Intermediate"
    },
    enrolledDate: "2025-10-25",
    paymentStatus: "completed",
    progress: 40,
    lastActivity: "2025-11-01",
    amount: "$199.00"
  },
  {
    id: 3,
    user: {
      name: "Emma Rodriguez",
      email: "emma.rodriguez@email.com",
      avatar: "https://images.unsplash.com/photo-1734456611474-13245d164868",
      avatarAlt: "Professional headshot of Hispanic woman with dark hair in business attire"
    },
    course: {
      title: "Holistic Nutrition Guide",
      level: "Advanced"
    },
    enrolledDate: "2025-10-30",
    paymentStatus: "pending",
    progress: 15,
    lastActivity: "2025-10-31",
    amount: "$299.00"
  },
  {
    id: 4,
    user: {
      name: "David Thompson",
      email: "david.thompson@email.com",
      avatar: "https://images.unsplash.com/photo-1735181094336-7fa757df9622",
      avatarAlt: "Professional headshot of middle-aged man with beard in gray shirt"
    },
    course: {
      title: "Yoga for Beginners",
      level: "Beginner"
    },
    enrolledDate: "2025-11-01",
    paymentStatus: "completed",
    progress: 25,
    lastActivity: "2025-11-03",
    amount: "$129.00"
  },
  {
    id: 5,
    user: {
      name: "Lisa Park",
      email: "lisa.park@email.com",
      avatar: "https://images.unsplash.com/photo-1560859389-c4fb2bd88016",
      avatarAlt: "Professional headshot of Asian woman with long black hair in white top"
    },
    course: {
      title: "Sleep Optimization Program",
      level: "Intermediate"
    },
    enrolledDate: "2025-10-26",
    paymentStatus: "refunded",
    progress: 0,
    lastActivity: "2025-10-27",
    amount: "$179.00"
  }];


  const getStatusBadge = (status) => {
    const statusConfig = {
      completed: { color: 'bg-success text-success-foreground', label: 'Completed' },
      pending: { color: 'bg-warning text-warning-foreground', label: 'Pending' },
      refunded: { color: 'bg-error text-error-foreground', label: 'Refunded' },
      failed: { color: 'bg-error text-error-foreground', label: 'Failed' }
    };

    const config = statusConfig?.[status] || statusConfig?.pending;

    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${config?.color}`}>
        {config?.label}
      </span>);

  };

  const getLevelBadge = (level) => {
    const levelConfig = {
      'Beginner': 'bg-primary/10 text-primary',
      'Intermediate': 'bg-accent/10 text-accent',
      'Advanced': 'bg-secondary/10 text-secondary'
    };

    return (
      <span className={`px-2 py-1 rounded text-xs font-medium ${levelConfig?.[level] || levelConfig?.Beginner}`}>
        {level}
      </span>);

  };

  const handleSelectEnrollment = (enrollmentId) => {
    setSelectedEnrollments((prev) =>
    prev?.includes(enrollmentId) ?
    prev?.filter((id) => id !== enrollmentId) :
    [...prev, enrollmentId]
    );
  };

  const handleSelectAll = () => {
    if (selectedEnrollments?.length === enrollments?.length) {
      setSelectedEnrollments([]);
    } else {
      setSelectedEnrollments(enrollments?.map((e) => e?.id));
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-wellness overflow-hidden">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-heading font-semibold text-foreground">
              Recent Enrollments
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Manage user enrollments and payment status
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm" iconName="Download" iconPosition="left">
              Export
            </Button>
            <Button variant="default" size="sm" iconName="Plus" iconPosition="left">
              Manual Enrollment
            </Button>
          </div>
        </div>
      </div>
      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left p-4">
                <input
                  type="checkbox"
                  checked={selectedEnrollments?.length === enrollments?.length}
                  onChange={handleSelectAll}
                  className="rounded border-border" />

              </th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">User</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Course</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Enrolled</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Payment</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Progress</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Last Activity</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {enrollments?.map((enrollment) =>
            <tr key={enrollment?.id} className="border-b border-border hover:bg-muted/30 transition-wellness">
                <td className="p-4">
                  <input
                  type="checkbox"
                  checked={selectedEnrollments?.includes(enrollment?.id)}
                  onChange={() => handleSelectEnrollment(enrollment?.id)}
                  className="rounded border-border" />

                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-3">
                    <Image
                    src={enrollment?.user?.avatar}
                    alt={enrollment?.user?.avatarAlt}
                    className="w-10 h-10 rounded-full object-cover" />

                    <div>
                      <p className="font-medium text-foreground">{enrollment?.user?.name}</p>
                      <p className="text-sm text-muted-foreground">{enrollment?.user?.email}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <div>
                    <p className="font-medium text-foreground">{enrollment?.course?.title}</p>
                    <div className="mt-1">
                      {getLevelBadge(enrollment?.course?.level)}
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <div>
                    <p className="text-sm text-foreground">{enrollment?.enrolledDate}</p>
                    <p className="text-sm text-muted-foreground">{enrollment?.amount}</p>
                  </div>
                </td>
                <td className="p-4">
                  {getStatusBadge(enrollment?.paymentStatus)}
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                      className="h-full bg-primary transition-all duration-300"
                      style={{ width: `${enrollment?.progress}%` }} />

                    </div>
                    <span className="text-sm text-muted-foreground">{enrollment?.progress}%</span>
                  </div>
                </td>
                <td className="p-4">
                  <p className="text-sm text-foreground">{enrollment?.lastActivity}</p>
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm" iconName="Eye">
                    </Button>
                    <Button variant="ghost" size="sm" iconName="Edit">
                    </Button>
                    <Button variant="ghost" size="sm" iconName="MoreHorizontal">
                    </Button>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {/* Mobile Cards */}
      <div className="lg:hidden space-y-4 p-4">
        {enrollments?.map((enrollment) =>
        <div key={enrollment?.id} className="bg-background border border-border rounded-lg p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <input
                type="checkbox"
                checked={selectedEnrollments?.includes(enrollment?.id)}
                onChange={() => handleSelectEnrollment(enrollment?.id)}
                className="rounded border-border mt-1" />

                <Image
                src={enrollment?.user?.avatar}
                alt={enrollment?.user?.avatarAlt}
                className="w-12 h-12 rounded-full object-cover" />

                <div>
                  <p className="font-medium text-foreground">{enrollment?.user?.name}</p>
                  <p className="text-sm text-muted-foreground">{enrollment?.user?.email}</p>
                </div>
              </div>
              {getStatusBadge(enrollment?.paymentStatus)}
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Course:</span>
                <span className="text-sm font-medium text-foreground">{enrollment?.course?.title}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Level:</span>
                {getLevelBadge(enrollment?.course?.level)}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Progress:</span>
                <div className="flex items-center space-x-2">
                  <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                    <div
                    className="h-full bg-primary transition-all duration-300"
                    style={{ width: `${enrollment?.progress}%` }} />

                  </div>
                  <span className="text-sm text-muted-foreground">{enrollment?.progress}%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Amount:</span>
                <span className="text-sm font-medium text-foreground">{enrollment?.amount}</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
              <span className="text-xs text-muted-foreground">Last activity: {enrollment?.lastActivity}</span>
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm" iconName="Eye">
                </Button>
                <Button variant="ghost" size="sm" iconName="Edit">
                </Button>
                <Button variant="ghost" size="sm" iconName="MoreHorizontal">
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Pagination */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing 1 to 5 of 127 enrollments
          </p>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" iconName="ChevronLeft" disabled>
              Previous
            </Button>
            <Button variant="outline" size="sm">
              1
            </Button>
            <Button variant="ghost" size="sm">
              2
            </Button>
            <Button variant="ghost" size="sm">
              3
            </Button>
            <Button variant="outline" size="sm" iconName="ChevronRight">
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>);

};

export default EnrollmentTable;