/**
 * Application constants
 */

export const APP_CONFIG = {
  NAME: "puump uup®",
  VERSION: "1.0.0",
  SUPPORT_EMAIL: "support@puumpuup.com",
} as const;

export const SLIDER_DEFAULTS = {
  MIN: 0,
  MAX: 100,
  STEP: 1,
  INITIAL_VALUE: 50,
} as const;

export const TIMER_DEFAULTS = {
  MIN_SECONDS: 1,
  MAX_SECONDS: 3600, // 1 hour
  DEFAULT_SECONDS: 300, // 5 minutes
} as const;

export const PRESSURE_DEFAULTS = {
  MIN: 0.1,
  MAX: 10.0,
  STEP: 0.1,
  DEFAULT: 2.5,
} as const;

export const ANIMATION_DURATION = {
  SHORT: 200,
  MEDIUM: 300,
  LONG: 500,
} as const;

export const SCREEN_BREAKPOINTS = {
  SMALL: 320,
  MEDIUM: 768,
  LARGE: 1024,
} as const;
