import { useEffect } from 'react';
import { useTaskStore } from '../store/taskStore';
import { useUserStore } from '../store/userStore';

export function useAppInit() {
  const hydrateTask = useTaskStore((s) => s.hydrate);
  const hydrateUser = useUserStore((s) => s.hydrate);
  const isTaskHydrated = useTaskStore((s) => s.isHydrated);
  const isUserHydrated = useUserStore((s) => s.isHydrated);

  useEffect(() => {
    Promise.all([hydrateTask(), hydrateUser()]);
  }, []);

  return {
    isReady: isTaskHydrated && isUserHydrated,
  };
}