
import {
  useCallback,
  useRef,
  useState,
} from 'react';

import { AppState } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { orderError } from '../services/orderApi';

export function useOrderQuery<T>(
  load: (signal: AbortSignal) => Promise<T>,
  pollMs = 0
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const retryRef = useRef<() => void>(() => {});

  useFocusEffect(
    useCallback(() => {
      let active = true;
      let running = false;
      let blocked = false;

      let controller: AbortController | undefined;

      setData(null);
      setError('');

      async function refresh(force = false) {
        if (
          !active ||
          running ||
          (blocked && !force)
        ) return;

        running = true;
        blocked = false;

        controller = new AbortController();

        setLoading(true);
        setError('');

        try {
          const result = await load(
            controller.signal
          );

          if (active) {
            setData(result);
          }

        } catch (err) {
          if (active) {
            blocked = true;
            setError(orderError(err));
          }

        } finally {
          running = false;

          if (active) {
            setLoading(false);
          }
        }
      }

      retryRef.current = () => {
        void refresh(true);
      };

      void refresh(true);

      // Automatic polling
      const timer = pollMs > 0
        ? setInterval(() => {
            if (
              AppState.currentState !== 'background' &&
              AppState.currentState !== 'inactive'
            ) {
              void refresh();
            }
          }, pollMs)
        : undefined;

      // Refresh when returning to the app
      const subscription = AppState.addEventListener(
        'change',
        (state) => {
          if (state === 'active') {
            void refresh(true);
          }
        }
      );

      return () => {
        active = false;
        controller?.abort();

        if (timer !== undefined) {
          clearInterval(timer);
        }

        subscription.remove();

        retryRef.current = () => {};
      };

    }, [load, pollMs])
  );

  return {
    data,
    loading,
    error,
    retry: () => retryRef.current(),
  };
}
