import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../context/authStore';

const ProtectedRoute = ({ children, role }) => {
  const navigate = useNavigate();
  const { user, token } = useAuthStore();

  useEffect(() => {
    console.log('ProtectedRoute check:', { token: !!token, userRole: user?.role, requiredRole: role });
    if (!token) {
      navigate('/login');
      return;
    }

    if (role && user?.role !== role) {
      console.log('Role mismatch! Redirecting to /');
      navigate('/');
    }
  }, [token, user, role, navigate]);

  if (!token) {
    return null;
  }

  if (role && user?.role !== role) {
    return null;
  }

  return children;
};

export default ProtectedRoute;
