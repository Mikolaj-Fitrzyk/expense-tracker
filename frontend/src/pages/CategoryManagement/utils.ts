/**
 * Utility functions for the CategoryManagement page
 */

/**
 * Helper function to format date
 */
export const formatDate = (dateStr: string): string => {
  const date = new Date(dateStr);
  return date.toLocaleDateString();
};

/**
 * Helper function to format currency
 */
export const formatCurrency = (amount: number, currency: string = 'USD'): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2
  }).format(amount);
};

/**
 * Gets currency symbol from currency code
 */
export const getCurrencySymbol = (currencyCode: string): string => {
  switch(currencyCode?.toUpperCase()) {
    case 'USD': return '$';
    case 'AUD': return '$';
    case 'EUR': return '€';
    case 'GBP': return '£';
    case 'JPY': return '¥';
    default: return currencyCode || '$';
  }
}; 