import { useState, useCallback, useEffect } from 'react';

type AsyncStatus = 'idle' | 'loading' | 'success' | 'error';

interface AsyncState<T> {
  data: T | null;
  status: AsyncStatus;
  error: string | null;
  isLoading: boolean;
  isSuccess: boolean;
  isError: boolean;
}

interface UseAsyncReturn<T> extends AsyncState<T> {
  execute: (...args: any[]) => Promise<void>;
  reset: () => void;
}

export function useAsync<T>(
  asyncFn: (...args: any[]) => Promise<T>,
  immediate = false
): UseAsyncReturn<T> {
  const [state, setState] = useState<AsyncState<T>>({
    data: null,
    status: 'idle',
    error: null,
    isLoading: false,
    isSuccess: false,
    isError: false,
  });

  const execute = useCallback(
    async (...args: any[]) => {
      setState({
        data: null,
        status: 'loading',
        error: null,
        isLoading: true,
        isSuccess: false,
        isError: false,
      });

      try {
        const result = await asyncFn(...args);
        setState({
          data: result,
          status: 'success',
          error: null,
          isLoading: false,
          isSuccess: true,
          isError: false,
        });
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : 'Terjadi Kesalahan';
        setState({
          data: null,
          status: 'error',
          error: message,
          isLoading: false,
          isSuccess: false,
          isError: true,
        });
      }
    },
    [asyncFn]
  );

  const reset = useCallback(() => {
    setState({
      data: null,
      status: 'idle',
      error: null,
      isLoading: false,
      isSuccess: false,
      isError: false,
    });
  }, []);

  useEffect(() => {
    if (immediate) execute();
  }, []);

  return { ...state, execute, reset };
}