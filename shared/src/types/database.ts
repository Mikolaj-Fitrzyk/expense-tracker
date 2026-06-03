// Database model types (matching Prisma schema)

export interface UserAccount {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Transaction {
  id: number;
  userId: number;
  transactionDate: Date;
  value: number;
  currency: string;
  description: string;
  matchKey: string;
  bankAccount: string;
  templateId: number;
  matchId: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface TransactionCategory {
  id: number;
  userId: number;
  name: string;
  groupId: number;
  type: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface TransactionGroup {
  id: number;
  userId: number;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ImportTemplate {
  id: number;
  userId: number;
  name: string;
  dateColumn: number;
  descriptionColumn: number;
  bankAccountColumn: number;
  amountColumn: number | null;
  creditColumn: number | null;
  debitColumn: number | null;
  hasSingleAmountColumn: boolean;
  dateFormat: string;
  excludePatterns: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface TransactionMatch {
  id: number;
  userId: number;
  categoryId: number;
  description: string;
  createdAt: Date;
  updatedAt: Date;
} 