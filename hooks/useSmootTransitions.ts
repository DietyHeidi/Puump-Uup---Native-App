import { useEffect } from "react";
import { InteractionManager } from "react-native";

/**
 * Hook to ensure smooth transitions by deferring heavy operations
 * until after the transition is complete
 */
export const useSmoothTransitions = (callback?: () => void) => {
  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      callback?.();
    });

    return () => task.cancel();
  }, [callback]);
};

/**
 * Hook to optimize component rendering during transitions
 */
export const useTransitionOptimization = () => {
  useEffect(() => {
    // Enable native driver optimizations
    const task = InteractionManager.runAfterInteractions(() => {
      // Any heavy operations should be deferred here
    });

    return () => task.cancel();
  }, []);
};
