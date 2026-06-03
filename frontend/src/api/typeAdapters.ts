import { 
  ParsedTransactionType, 
  UploadResponseType,
  TemplateResponseType,
  CategoryResponseType,
  GroupResponseType 
} from '../../../shared/src/validation';

import { 
  Transaction, 
  UploadResponse, 
  ImportTemplate, 
  Category, 
  Group,
  CategoryType 
} from '../types';

// ===========================================
// ADAPTER FUNCTIONS: Shared → Frontend Types
// ===========================================

/**
 * Convert shared ParsedTransaction to frontend Transaction
 */
export const adaptTransaction = (parsed: ParsedTransactionType): Transaction => {
  return {
    id: parsed.id || 0,
    templateId: parsed.templateId,
    userId: parsed.userId,
    date: parsed.date,
    value: parsed.value,
    currency: parsed.currency,
    description: parsed.description,
    matchKey: parsed.matchKey,
    bankAccount: parsed.bankAccount,
    match: parsed.match ? {
      id: parsed.match.id,
      category: {
        id: parsed.match.category.id,
        label: parsed.match.category.name, // name → label
        group: {
          id: parsed.match.category.group.id,
          label: parsed.match.category.group.name, // name → label
        },
        type: parsed.match.category.type as CategoryType,
      },
      words: parsed.match.words,
      confidence: parsed.match.confidence,
    } : null,
  };
};

/**
 * Convert shared UploadResponse to frontend UploadResponse
 */
export const adaptUploadResponse = (shared: UploadResponseType): UploadResponse => {
  return {
    matched: shared.matched.map(adaptTransaction),
    notMatched: shared.unmatched.map(adaptTransaction), // unmatched → notMatched
  };
};

/**
 * Convert shared Template to frontend ImportTemplate
 */
export const adaptTemplate = (shared: TemplateResponseType): ImportTemplate => {
  return {
    id: shared.id,
    label: shared.name, // name → label
    dateColumn: shared.dateColumn,
    descriptionColumn: shared.descriptionColumn,
    bankAccountColumn: shared.bankAccountColumn,
    amountColumn: shared.amountColumn,
    creditColumn: shared.creditColumn,
    debitColumn: shared.debitColumn,
    hasSingleAmountColumn: shared.hasSingleAmountColumn,
    dateFormat: shared.dateFormat,
    excludePatterns: shared.excludePatterns,
  };
};

/**
 * Convert shared Category to frontend Category
 */
export const adaptCategory = (shared: CategoryResponseType, group?: Group): Category => {
  return {
    id: shared.id,
    label: shared.name, // name → label
    group: group || {
      id: shared.groupId,
      label: `Group ${shared.groupId}`, // Fallback if group not provided
    },
    type: shared.type as CategoryType,
  };
};

/**
 * Convert shared Group to frontend Group
 */
export const adaptGroup = (shared: GroupResponseType): Group => {
  return {
    id: shared.id,
    label: shared.name, // name → label
  };
};

// ===========================================
// ADAPTER FUNCTIONS: Frontend → Shared Types
// ===========================================

/**
 * Convert frontend Transaction to shared format for submission
 */
export const adaptTransactionForSubmit = (frontend: Transaction) => {
  return {
    templateId: frontend.templateId,
    userId: frontend.userId,
    date: frontend.date,
    value: frontend.value,
    currency: frontend.currency,
    description: frontend.description,
    matchKey: frontend.matchKey,
    bankAccount: frontend.bankAccount,
    match: frontend.match ? {
      category: {
        id: frontend.match.category.id!,
      },
      words: frontend.match.words,
    } : undefined,
  };
}; 