import { db } from '../../../src/db/client';
import { TEST_USER_ID } from './testUtils';

// ===========================================
// GROUP FACTORIES
// ===========================================

/**
 * Create a test group with explicit name
 */
export const createGroup = async (name: string, userId: number = TEST_USER_ID) => {
  return await db.transactionGroup.create({
    data: {
      userId,
      name,
    },
    include: {
      _count: {
        select: {
          categories: true
        }
      }
    }
  });
};

// ===========================================
// CATEGORY FACTORIES  
// ===========================================

/**
 * Create a test category with explicit parameters
 */
export const createCategory = async (
  name: string, 
  type: 'EXPENSE' | 'INCOME', 
  groupId: number, 
  userId: number = TEST_USER_ID
) => {
  return await db.transactionCategory.create({
    data: {
      userId,
      name,
      type,
      groupId,
    },
    include: {
      group: true
    }
  });
};

// ===========================================
// IMPORT TEMPLATE FACTORIES
// ===========================================

/**
 * Create a test import template with explicit parameters
 */
export const createImportTemplate = async (
  name: string,
  dateColumn: number,
  descriptionColumn: number,
  bankAccountColumn: number,
  amountColumn: number = 4,
  userId: number = TEST_USER_ID
) => {
  return await db.importTemplate.create({
    data: {
      userId,
      name,
      dateColumn,
      descriptionColumn,
      bankAccountColumn,
      hasSingleAmountColumn: true,
      amountColumn,
      dateFormat: 'DD/MM/YYYY',
      excludePatterns: [], // Array for PostgreSQL
    }
  });
};

// ===========================================
// TRANSACTION MATCH FACTORIES
// ===========================================

/**
 * Create a test transaction match with explicit parameters
 */
export const createTransactionMatch = async (
  words: string,
  categoryId: number,
  userId: number = TEST_USER_ID
) => {
  return await db.transactionMatch.create({
    data: {
      userId,
      categoryId,
      words,
    },
    include: {
      category: true
    }
  });
};

// ===========================================
// TRANSACTION FACTORIES
// ===========================================

/**
 * Create a test transaction with explicit parameters
 */
export const createTransaction = async (
  description: string,
  value: number,
  templateId: number,
  matchId: number,
  transactionDate: Date = new Date(),
  userId: number = TEST_USER_ID
) => {
  return await db.transaction.create({
    data: {
      userId,
      description,
      value,
      templateId,
      matchId,
      transactionDate,
      currency: 'AUD',
      matchKey: description.toLowerCase().replace(/\s+/g, '_'),
      bankAccount: 'Test Account',
    },
    include: {
      template: true,
      match: {
        include: {
          category: true
        }
      }
    }
  });
}; 