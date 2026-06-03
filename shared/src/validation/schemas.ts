import { z } from 'zod';

// ===========================================
// SHARED TYPES
// ===========================================

export const IdParam = z.object({
  id: z.coerce.number().int().positive(),
});

// ===========================================
// TRANSACTION SCHEMAS
// ===========================================

export const GetTransactionsQuery = z.object({
  from: z.string().datetime().optional(),
  to: z.string().datetime().optional(),
});

export const TransactionResponse = z.object({
  id: z.number(),
  userId: z.number(),
  transactionDate: z.string(),
  value: z.number(),
  currency: z.string(),
  description: z.string(),
  matchKey: z.string(),
  bankAccount: z.string(),
  templateId: z.number(),
  matchId: z.number(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

// ===========================================
// CATEGORY SCHEMAS
// ===========================================

export const CreateCategoryRequest = z.object({
  groupId: z.number().int().positive(),
  name: z.string().trim().min(1, "Category name cannot be empty"),
  type: z.string().min(1),
});

export const UpdateCategoryRequest = z.object({
  name: z.string().trim().min(1, "Category name cannot be empty"),
});

export const CategoryResponse = z.object({
  id: z.number(),
  userId: z.number(),
  name: z.string(),
  groupId: z.number(),
  type: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

// ===========================================
// GROUP SCHEMAS
// ===========================================

export const CreateGroupRequest = z.object({
  name: z.string().trim().min(1, "Group name cannot be empty"),
});

export const UpdateGroupRequest = z.object({
  name: z.string().trim().min(1, "Group name cannot be empty"),
});

export const GroupResponse = z.object({
  id: z.number(),
  userId: z.number(),
  name: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

// ===========================================
// TEMPLATE SCHEMAS
// ===========================================

export const CreateTemplateRequest = z.object({
  name: z.string().min(1).trim(),
  dateColumn: z.number().int().nonnegative(),
  descriptionColumn: z.number().int().nonnegative(),
  bankAccountColumn: z.number().int().nonnegative(),
  amountColumn: z.number().int().nonnegative().optional(),
  creditColumn: z.number().int().nonnegative().optional(),
  debitColumn: z.number().int().nonnegative().optional(),
  hasSingleAmountColumn: z.boolean(),
  dateFormat: z.string().min(1),
  excludePatterns: z.array(z.string()).default([]),
});

export const TemplateResponse = z.object({
  id: z.number(),
  userId: z.number(),
  name: z.string(),
  dateColumn: z.number(),
  descriptionColumn: z.number(),
  bankAccountColumn: z.number(),
  amountColumn: z.number().nullable(),
  creditColumn: z.number().nullable(),
  debitColumn: z.number().nullable(),
  hasSingleAmountColumn: z.boolean(),
  dateFormat: z.string(),
  excludePatterns: z.array(z.string()),
  createdAt: z.string(),
  updatedAt: z.string(),
});

// ===========================================
// UPLOAD SCHEMAS
// ===========================================

export const UploadRequest = z.object({
  templateId: z.coerce.number().int().positive(),
});

export const ParsedTransactionMatch = z.object({
  id: z.number(),
  category: z.object({
    id: z.number(),
    name: z.string(),
    type: z.string(),
    group: z.object({
      id: z.number(),
      name: z.string(),
    }),
  }),
  words: z.string(),
  confidence: z.number(),
});

export const ParsedTransaction = z.object({
  id: z.number().optional(),
  templateId: z.number(),
  userId: z.number(),
  date: z.string(), // ISO string format
  value: z.number(),
  currency: z.string(),
  description: z.string(),
  matchKey: z.string(),
  bankAccount: z.string(),
  match: ParsedTransactionMatch.nullable(),
});

export const UploadResponse = z.object({
  matched: z.array(ParsedTransaction),
  unmatched: z.array(ParsedTransaction),
});

export const SubmitRequest = z.object({
  categorised: z.array(z.object({
    templateId: z.number(),
    userId: z.number(),
    date: z.string(),
    value: z.number(),
    currency: z.string(),
    description: z.string(),
    matchKey: z.string(),
    bankAccount: z.string(),
    match: z.object({
      category: z.object({
        id: z.number(),
      }),
      words: z.string(),
    }),
  })),
});

// ===========================================
// ERROR RESPONSE
// ===========================================

export const ErrorResponse = z.object({
  error: z.string(),
});

// ===========================================
// TYPE EXPORTS
// ===========================================

export type GetTransactionsQueryType = z.infer<typeof GetTransactionsQuery>;
export type TransactionResponseType = z.infer<typeof TransactionResponse>;
export type CreateCategoryRequestType = z.infer<typeof CreateCategoryRequest>;
export type UpdateCategoryRequestType = z.infer<typeof UpdateCategoryRequest>;
export type CategoryResponseType = z.infer<typeof CategoryResponse>;
export type CreateGroupRequestType = z.infer<typeof CreateGroupRequest>;
export type UpdateGroupRequestType = z.infer<typeof UpdateGroupRequest>;
export type GroupResponseType = z.infer<typeof GroupResponse>;
export type CreateTemplateRequestType = z.infer<typeof CreateTemplateRequest>;
export type TemplateResponseType = z.infer<typeof TemplateResponse>;
export type UploadRequestType = z.infer<typeof UploadRequest>;
export type ParsedTransactionMatchType = z.infer<typeof ParsedTransactionMatch>;
export type ParsedTransactionType = z.infer<typeof ParsedTransaction>;
export type UploadResponseType = z.infer<typeof UploadResponse>;
export type SubmitRequestType = z.infer<typeof SubmitRequest>;
export type ErrorResponseType = z.infer<typeof ErrorResponse>; 