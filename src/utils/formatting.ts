/**
 * Formatting Utilities
 *
 * Number and date formatting helpers used across the app.
 */

/** Format a number with comma separators: 1234 → "1,234" */
export const formatNumber = (num: number): string => {
  return num.toLocaleString('en-US');
};

/** Format percentage: 0.756 → "75.6%" */
export const formatPercentage = (value: number, decimals = 1): string => {
  return `${(value * 100).toFixed(decimals)}%`;
};

/** Format date to readable string: "Jul 4, 2026" */
export const formatDate = (date: Date): string => {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

/** Format time to readable string: "10:30 PM" */
export const formatTime = (date: Date): string => {
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
};

/** Truncate text with ellipsis */
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 3)}...`;
};
