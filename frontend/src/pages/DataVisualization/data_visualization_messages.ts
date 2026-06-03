/**
 * Text content for the Data Visualization page
 * Centralizing messages makes localization and content updates easier
 */
export const messages = {
  // Page headers
  pageTitle: "Financial Data Visualization",
  visualizationHeader: "Expense Breakdown",
  transactionsHeader: "Transactions",
  financialSummaryHeader: "Financial Summary",
  
  // Tab labels
  categoriesTabLabel: "Categories",
  treemapTabLabel: "Treemap",

  // Category and chips
  uncategorizedLabel: "Uncategorized",
  
  // Date selector
  dateRangeLabel: "Date Range:",
  fromLabel: "From",
  toLabel: "To",
  loadDataButton: "Load Data",
  
  // Visualization placeholder
  visualizationPlaceholder: "TODO: Implement financial data visualization grouped by categories and category groups. Income transactions should be positive, expenses negative, and ignored transactions listed without affecting totals.",
  
  // Table headers
  dateColumn: "Date",
  descriptionColumn: "Description",
  categoryColumn: "Category",
  amountColumn: "Amount",
  bankAccountColumn: "Bank Account",
  groupColumn: 'Group',
  
  // Empty and loading states
  noTransactionsFound: "No transactions found for the selected period.",
  loadingTransactions: "Loading transactions...",
  
  // Error message
  loadError: "Failed to load transactions. Please try again."
}; 