// Class names for the Progress component, following the project's
// light/dark theming convention used across other templates.
export const progressClassNames = {
  // The outer track that holds the filled indicator.
  base: 'overflow-hidden rounded-full w-full',

  // The filled indicator (bar). Width is applied inline based on `value`.
  indicator: 'h-full rounded-full',

  // Light mode colors
  light: {
    track: 'bg-secondary',
    indicator: 'bg-primary',
  },

  // Dark mode colors
  dark: {
    track: 'bg-dark-secondary',
    indicator: 'bg-dark-primary',
  },
};
