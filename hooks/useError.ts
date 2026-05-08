import { useState, useCallback } from 'react';

interface ErrorState {
  message: string;
  type: 'error' | 'warning' | 'info';
}

interface UseErrorReturn {
  error: ErrorState | null;
  setError: (message: string, type?: ErrorState['type']) => void;
  clearError: () => void;
  withErrorHandling: <T>(fn: () => Promise<T>) => Promise<T | null>;
}

export function useError(): UseErrorReturn {
  const [error, setErrorState] = useState<ErrorState | null>(null);

  const setError = useCallback(
    (message: string, type: ErrorState['type'] = 'error') => {
      setErrorState({ message, type });
    },
    []
  );

  const clearError = useCallback(() => {
    setErrorState(null);
  }, []);

  const withErrorHandling = useCallback(
    async <T>(fn: () => Promise<T>): Promise<T | null> => {
      try {
        clearError();
        return await fn();
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : 'Terjadi Kesalahan Yang Tidak Diketahui';
        setError(message);
        return null;
      }
    },
    [setError, clearError]
  );

  return { error, setError, clearError, withErrorHandling };
}