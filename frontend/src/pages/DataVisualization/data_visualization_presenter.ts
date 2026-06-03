import { observable, action, computed, makeObservable, runInAction } from "mobx";
import { Transaction, Category, Group } from "../../types";
import { fetchTransactionsByDateRange } from "../../api/BackendService";

// Constants
const TRANSACTIONS_PER_PAGE = 20;

/**
 * Financial summary by transaction type (expense, income, ignored)
 */
export interface FinancialSummary {
  expense: number;  // Total expense amount (positive value)
  income: number;   // Total income amount (positive value)
  ignored: number;  // Total of ignored transactions (positive value)
}

export interface CategoryData {
  category: Category;
  transactions: Transaction[];
  summary: FinancialSummary;
}

export interface GroupData {
  group: Group;
  categories: Map<number, CategoryData>;
  summary: FinancialSummary;
}

export class DataVisualizationStore {
  // Observable properties
  @observable transactions: Transaction[] = [];
  @observable isLoading = false;
  @observable error: string | null = null;
  
  // Date range
  @observable startDate: string = new Date(new Date().getFullYear(), 0, 2).toISOString().split('T')[0]; // Default to January 2 of current year
  @observable endDate: string = new Date().toISOString().split('T')[0]; // Default to today
  
  // Pagination
  @observable page = 0;
  @observable rowsPerPage = TRANSACTIONS_PER_PAGE;
  
  // New field to store processed data
  @observable categorizedData: Map<number, GroupData> = new Map();
  
  // UI state
  @observable tabValue = 0;
  
  constructor() {
    makeObservable(this);
    
    // Automatically load transactions when the store is created
    this.loadTransactions();
  }
  
  // Computed properties
  @computed get visibleTransactions() {
    return this.transactions.slice(
      this.page * this.rowsPerPage,
      this.page * this.rowsPerPage + this.rowsPerPage
    );
  }
  
  // Tab management
  @action handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    this.tabValue = newValue;
  };
  
  // Date range handlers
  @action handleDateChange = (startDate: string, endDate: string) => {
    this.startDate = startDate;
    this.endDate = endDate;
    this.loadTransactions();
  };
  
  // Actions
  @action setStartDate = (date: string) => {
    this.startDate = date;
  }
  
  @action setEndDate = (date: string) => {
    this.endDate = date;
  }
  
  @action setPage = (page: number) => {
    this.page = page;
  }
  
  @action setRowsPerPage = (rowsPerPage: number) => {
    this.rowsPerPage = rowsPerPage;
    this.page = 0; // Reset to first page when changing rows per page
  }
  
  @action setTabValue = (value: number) => {
    this.tabValue = value;
  }
  
  @action loadTransactions = async () => {
    this.isLoading = true;
    this.error = null;
    
    try {
      const from = new Date(this.startDate);
      const to = new Date(this.endDate);
      
      console.log(`Loading transactions for date range: ${from.toDateString()} to ${to.toDateString()}`);
      
      const data = await fetchTransactionsByDateRange(from, to);
      
      runInAction(() => {
        this.transactions = data;
        this.isLoading = false;
        
        // Process the transactions into categorized data
        this.categorizedData = this.processTransactionsData(data);
      });
    } catch (error) {
      runInAction(() => {
        this.error = "Failed to load transactions. Please try again.";
        this.isLoading = false;
        console.error(error);
      });
    }
  }
  
  /**
   * Processes transactions into a structured map of groups and their categories
   * with financial summaries at all levels
   * @param transactions The raw transactions to process
   * @returns A map of group IDs to GroupData objects containing groups and their categories with transactions
   */
  processTransactionsData = (transactions: Transaction[]): Map<number, GroupData> => {
    // Create a new map to store our organized data
    const groupsMap = new Map<number, GroupData>();
    
    // Process all transactions to extract unique groups and categories with their transactions
    transactions.forEach(transaction => {      
      const category = transaction.match!.category;
      const group = category.group!;
      
      // Get or create group data
      let groupData = groupsMap.get(group.id);
      if (!groupData) {
        groupData = {
          group: group,
          categories: new Map<number, CategoryData>(),
          summary: { expense: 0, income: 0, ignored: 0 }
        };
        groupsMap.set(group.id, groupData);
      }
      
      // Get or create category data
      let categoryData = groupData.categories.get(category.id!);
      if (!categoryData) {
        categoryData = {
          category: category,
          transactions: [],
          summary: { expense: 0, income: 0, ignored: 0 }
        };
        groupData.categories.set(category.id!, categoryData);
      }
      
      // Add the transaction to the category's transactions array
      categoryData.transactions.push(transaction);
      
      // Update financial summaries based on transaction type
      const absValue = Math.abs(transaction.value);
      
      // Update category summary
      switch(category.type) {
        case 'EXPENSE':
          categoryData.summary.expense += absValue;
          groupData.summary.expense += absValue;
          break;
        case 'INCOME':
          categoryData.summary.income += absValue;
          groupData.summary.income += absValue;
          break;
        default:
          categoryData.summary.ignored += absValue;
          groupData.summary.ignored += absValue;
      }
    });
    
    console.log(groupsMap);
    return groupsMap;
  };
} 