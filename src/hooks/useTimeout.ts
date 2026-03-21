import { useEffect, useRef, useCallback } from 'react';

export const useTimeout = (callback: () => void, delay: number | null) => {
  const savedCallback = useRef(callback);
  const timeoutRef = useRef<number | null>(null);

  // Remember the latest callback
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  // Set up the timeout
  useEffect(() => {
    // Don't schedule if no delay is specified
    if (delay === null) {
      return;
    }

    const tick = () => {
      savedCallback.current();
    };

    timeoutRef.current = window.setTimeout(tick, delay);

    // Cleanup
    return () => {
      if (timeoutRef.current !== null) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [delay]);

  // Function to clear the timeout manually
  const clear = useCallback(() => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  // Function to reset the timeout
  const reset = useCallback(() => {
    clear();
    if (delay !== null) {
      const tick = () => {
        savedCallback.current();
      };
      timeoutRef.current = window.setTimeout(tick, delay);
    }
  }, [delay, clear]);

  return { reset, clear };
};