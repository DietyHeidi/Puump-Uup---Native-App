import { InteractionManager } from "react-native";

/**
 * Defer heavy operations until after interactions are complete
 * This ensures smooth transitions and animations
 */
export const deferUntilInteractionComplete = (callback: () => void): void => {
  InteractionManager.runAfterInteractions(callback);
};

/**
 * Batch multiple state updates to prevent unnecessary re-renders
 */
export const batchUpdates = (updates: (() => void)[]): void => {
  InteractionManager.runAfterInteractions(() => {
    updates.forEach((update) => update());
  });
};

/**
 * Optimize component mounting by deferring non-critical operations
 */
export const optimizeMount = (
  criticalCallback: () => void,
  deferredCallback?: () => void,
): void => {
  // Execute critical operations immediately
  criticalCallback();

  // Defer non-critical operations
  if (deferredCallback) {
    InteractionManager.runAfterInteractions(deferredCallback);
  }
};

/**
 * Create a debounced function for smooth user interactions
 */
export const createSmoothDebounce = <T extends (...args: any[]) => void>(
  func: T,
  delay: number = 300,
): T => {
  let timeoutId: NodeJS.Timeout;

  return ((...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      InteractionManager.runAfterInteractions(() => {
        func(...args);
      });
    }, delay);
  }) as T;
};

/**
 * Optimize scroll performance by throttling scroll events
 */
export const createSmoothScrollHandler = (
  handler: (event: any) => void,
  throttleMs: number = 16,
) => {
  let lastCall = 0;

  return (event: any) => {
    const now = Date.now();
    if (now - lastCall >= throttleMs) {
      lastCall = now;
      InteractionManager.runAfterInteractions(() => {
        handler(event);
      });
    }
  };
};
