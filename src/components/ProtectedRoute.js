import React, { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { isAuthenticated, isTokenExpired, clearAuth } from '../utils/auth';
import { CircularProgress, Box } from '@mui/material';
import { authAPI } from '../services/api';

const ProtectedRoute = ({ children }) => {
  const [checking, setChecking] = useState(true);
  const [valid, setValid] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const validate = async () => {
      if (!isAuthenticated() || isTokenExpired()) {
        clearAuth();
        setValid(false);
        setChecking(false);
        return;
      }
      try {
        await authAPI.validateToken();
        setValid(true);
      } catch {
        clearAuth();
        setValid(false);
      } finally {
        setChecking(false);
      }
    };
    validate();
  }, []);

  if (checking) {
    return (
      <Box className="h-screen flex items-center justify-center">
        <CircularProgress />
      </Box>
    );
  }

  return valid ? children : <Navigate to="/login" state={{ from: location }} />;
};

export default ProtectedRoute;
