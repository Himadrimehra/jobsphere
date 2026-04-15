import { useState, useCallback } from 'react';
import { useToast } from './useToast';

/**
 * Custom hook for handling async API requests
 * Automatically manages loading and error states
 * Optionally shows toast notifications
 */
export const useApi = (apiFunction, showToastOnError = true) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { showToast } = useToast();

  const execute = useCallback(
    async (...params) => {
      try {
        setLoading(true);
        setError(null);
        const result = await apiFunction(...params);
        return result;
      } catch (err) {
        const errorMessage = err.response?.data?.message || err.message || 'An error occurred';
        setError(errorMessage);
        
        if (showToastOnError) {
          showToast(errorMessage, 'error');
        }
        
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [apiFunction, showToastOnError, showToast]
  );

  return { loading, error, execute };
};
