export interface ImportTemplate {
  id: number | null;
  label: string;
  dateColumn: number;
  descriptionColumn: number;
  bankAccountColumn: number;
  amountColumn: number | null;
  creditColumn: number | null;
  debitColumn: number | null;
  hasSingleAmountColumn: boolean;
  dateFormat: string;
  excludePatterns: string[];
}

export type CreateTemplateRequest = Omit<ImportTemplate, 'id'>

export type Group = {
  id: number;
  label: string;
};

export enum CategoryType {
  INCOME = "INCOME",
  EXPENSE = "EXPENSE",
  IGNORED = "IGNORED",
}

export type Category = {
  id: number | undefined;
  label: string;
  group: Group | undefined;
  type: CategoryType | undefined;
};

export type Transaction = {
  id: number;
  templateId: number;
  userId: number;
  date: string;
  value: number;
  currency: string;
  description: string;
  matchKey: string;
  bankAccount: string;
  match: Match | null;
};

export type Match = {
  id: number | null;
  category: Category;
  words: string;
  confidence: number | null;
};

export type CreateGroupRequest = {
  name: string;
};

export type UpdateGroupRequest = {
  name: string;
};

export type CreateCategoryRequest = {
  name: string;
  groupId: number;
  type: CategoryType;
};

export type UpdateCategoryRequest = {
  name: string;
};

export type UploadRequest = {
  file: File;
  template: ImportTemplate;
};

export type UploadResponse = {
  matched: Transaction[];
  notMatched: Transaction[];
};

export type SubmitRequest = {
  categorised: Transaction[];
};


