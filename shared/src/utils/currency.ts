/**
 * Format a currency amount to display string
 * @param amount The amount in cents/minor units
 * @param currency Currency code (defaults to "AUD")
 * @param locale Locale for formatting (defaults to "en-AU")
 */
export const formatCurrency = (
  amount: number,
  currency: string = 'AUD',
  locale: string = 'en-AU'
): string => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(amount / 100); // Convert from cents to main unit
};

/**
 * Parse a currency string to cents/minor units
 * @param value The currency string to parse
 * @returns The amount in cents
 */
export const parseCurrency = (value: string): number => {
  // Remove currency symbols and spaces, then parse
  const cleanValue = value.replace(/[^0-9.-]/g, '');
  const parsed = parseFloat(cleanValue);
  
  if (isNaN(parsed)) {
    return 0;
  }
  
  // Convert to cents
  return Math.round(parsed * 100);
};

/**
 * Convert main currency unit to cents
 * @param amount Amount in main currency unit
 * @returns Amount in cents
 */
export const toCents = (amount: number): number => {
  return Math.round(amount * 100);
};

/**
 * Convert cents to main currency unit
 * @param cents Amount in cents
 * @returns Amount in main currency unit
 */
export const fromCents = (cents: number): number => {
  return cents / 100;
};

/**
 * Check if an amount is positive (income)
 */
export const isIncome = (amount: number): boolean => {
  return amount > 0;
};

/**
 * Check if an amount is negative (expense)
 */
export const isExpense = (amount: number): boolean => {
  return amount < 0;
}; 