import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const ProtectedRoute = ({ children, roles }) => {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;

  // Not authenticated
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Role-based access
  if (roles && roles.length > 0) {
    // Support both string and array for user.role
    const userRoles = Array.isArray(user.role) ? user.role : [user.role];
    const hasRole = roles.some(role => userRoles.includes(role));
    if (!hasRole) {
      return <Navigate to="/login" replace />;
    }
  }

  return children;
};

export default ProtectedRoute; 