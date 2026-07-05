/**
 * Greeting Utility
 *
 * Returns a time-based greeting: Good Morning, Good Afternoon,
 * Good Evening, or Good Night.
 */
export const getGreeting = (): string => {
  const hour = new Date().getHours();

  if (hour < 5) return 'Good Night';
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  if (hour < 21) return 'Good Evening';
  return 'Good Night';
};
