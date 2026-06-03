/**
 * Format a date to ISO string for API responses
 */
export const toISOString = (date: Date): string => {
  return date.toISOString();
};

/**
 * Parse an ISO string to Date
 */
export const fromISOString = (isoString: string): Date => {
  return new Date(isoString);
};

/**
 * Format a date for display
 * @param date The date to format
 * @param locale Locale for formatting (defaults to "en-AU")
 * @param options Intl.DateTimeFormatOptions
 */
export const formatDate = (
  date: Date,
  locale: string = 'en-AU',
  options: Intl.DateTimeFormatOptions = { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric',
    timeZone: 'Australia/Sydney'
  }
): string => {
  return new Intl.DateTimeFormat(locale, options).format(date);
};

/**
 * Format a date with time for display (Australian timezone)
 * @param date The date to format
 * @param locale Locale for formatting (defaults to "en-AU")
 */
export const formatDateTime = (
  date: Date,
  locale: string = 'en-AU'
): string => {
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Australia/Sydney'
  }).format(date);
};

/**
 * Parse a date string with custom format
 * Common formats: DD/MM/YYYY (Australian), MM/DD/YYYY, YYYY-MM-DD
 */
export const parseDate = (dateString: string, format: string): Date | null => {
  try {
    // Handle common formats - DD/MM/YYYY is standard in Australia
    if (format === 'DD/MM/YYYY') {
      const [day, month, year] = dateString.split('/').map(Number);
      return new Date(year, month - 1, day);
    }
    
    if (format === 'MM/DD/YYYY') {
      const [month, day, year] = dateString.split('/').map(Number);
      return new Date(year, month - 1, day);
    }
    
    if (format === 'YYYY-MM-DD') {
      return new Date(dateString);
    }
    
    // Fallback to standard parsing
    return new Date(dateString);
  } catch {
    return null;
  }
};

/**
 * Get start of day in Sydney timezone (00:00:00)
 */
export const startOfDay = (date: Date): Date => {
  // Convert to Sydney time, then get start of day
  const sydneyDate = new Date(date.toLocaleString("en-US", {timeZone: "Australia/Sydney"}));
  sydneyDate.setHours(0, 0, 0, 0);
  return sydneyDate;
};

/**
 * Get end of day in Sydney timezone (23:59:59.999)
 */
export const endOfDay = (date: Date): Date => {
  // Convert to Sydney time, then get end of day
  const sydneyDate = new Date(date.toLocaleString("en-US", {timeZone: "Australia/Sydney"}));
  sydneyDate.setHours(23, 59, 59, 999);
  return sydneyDate;
};

/**
 * Check if two dates are the same day (in Sydney timezone)
 */
export const isSameDay = (date1: Date, date2: Date): boolean => {
  const syd1 = new Date(date1.toLocaleString("en-US", {timeZone: "Australia/Sydney"}));
  const syd2 = new Date(date2.toLocaleString("en-US", {timeZone: "Australia/Sydney"}));
  
  return syd1.getFullYear() === syd2.getFullYear() &&
         syd1.getMonth() === syd2.getMonth() &&
         syd1.getDate() === syd2.getDate();
};

/**
 * Get date range for a month (in Sydney timezone)
 */
export const getMonthRange = (year: number, month: number): { start: Date; end: Date } => {
  // Create dates in Sydney timezone
  const start = new Date(year, month, 1);
  const end = new Date(year, month + 1, 0, 23, 59, 59, 999);
  return { start, end };
};

/**
 * Get current date/time in Sydney timezone
 */
export const nowInSydney = (): Date => {
  return new Date(new Date().toLocaleString("en-US", {timeZone: "Australia/Sydney"}));
}; 