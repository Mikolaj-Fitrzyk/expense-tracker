import { parse } from 'csv-parse/sync';
import { templateRepository, transactionMatchRepository } from '../db/repository';
import { parseDate, fromISOString } from '../../../shared/src/utils';
import { 
  ParsedTransactionType, 
  UploadResponseType, 
  SubmitRequestType 
} from '../../../shared/src/validation';
import { logger } from '../lib/logger';

// ===========================================
// UPLOAD SERVICE
// ===========================================

export class UploadService {
  
  /**
   * Process uploaded CSV file and return matched/unmatched transactions
   */
  async handleFileUpload(
    userId: number,
    templateId: number,
    csvBuffer: Buffer
  ): Promise<UploadResponseType> {
    try {
      // Get template for column mapping
      const template = await templateRepository.getTemplateByIdAndUserId(templateId, userId);
      if (!template) {
        throw new Error('Template not found or access denied');
      }

      // Parse CSV
      const csvText = csvBuffer.toString('utf-8');
      const records = parse(csvText, {
        skip_empty_lines: true,
        from_line: 2, // Skip header row
      }) as string[][];

      logger.info(`Processing ${records.length} CSV records for user ${userId}`);

      const matchedTransactions: ParsedTransactionType[] = [];
      const unmatchedTransactions: ParsedTransactionType[] = [];

      // Process each CSV row
      for (const record of records) {
        try {
          const parsedTransaction = await this.processTransaction(record, template, userId);
          
          if (parsedTransaction.match) {
            matchedTransactions.push(parsedTransaction);
          } else {
            unmatchedTransactions.push(parsedTransaction);
          }
        } catch (error) {
          logger.warn(`Skipping invalid transaction record: ${error}`);
          continue; // Skip invalid records
        }
      }

      logger.info(`Upload processed: ${matchedTransactions.length} matched, ${unmatchedTransactions.length} unmatched`);

      return {
        matched: matchedTransactions,
        unmatched: unmatchedTransactions
      };

    } catch (error) {
      logger.error('Error processing CSV upload:', error);
      throw new Error('Failed to process CSV file');
    }
  }

  /**
   * Submit categorized transactions to database
   */
  async handleSubmit(userId: number, request: SubmitRequestType): Promise<ParsedTransactionType[]> {
    try {
      if (!request.categorised || request.categorised.length === 0) {
        return [];
      }

      logger.info(`Submitting ${request.categorised.length} transactions for user ${userId}`);

      // Create or get match patterns and prepare transactions for bulk insert
      const transactionsToSave: {
        userId: number;
        transactionDate: Date;
        value: number;
        currency: string;
        description: string;
        matchKey: string;
        bankAccount: string;
        templateId: number;
        matchId: number;
      }[] = [];

      for (const submitted of request.categorised) {
        // Create or get the match pattern
        const match = await transactionMatchRepository.getOrCreateMatch(
          userId,
          submitted.match.category.id,
          submitted.match.words
        );

        // Parse the date (submitted.date is ISO string from frontend)
        const transactionDate = fromISOString(submitted.date);

        // Prepare transaction for bulk insert
        transactionsToSave.push({
          userId,
          transactionDate,
          value: submitted.value,
          currency: submitted.currency,
          description: submitted.description,
          matchKey: submitted.matchKey,
          bankAccount: submitted.bankAccount,
          templateId: submitted.templateId,
          matchId: match.id
        });
      }

      // Bulk insert transactions
      const transactionIds = await transactionMatchRepository.createManyTransactions(transactionsToSave);

      // Get the created transactions with full relations
      const savedTransactions = await transactionMatchRepository.getTransactionsByIds(transactionIds, userId);

      // Convert to response format
      const response = savedTransactions.map(this.formatTransactionResponse);

      logger.info(`Successfully saved ${response.length} transactions for user ${userId}`);
      return response;

    } catch (error) {
      logger.error('Error submitting transactions:', error);
      throw new Error('Failed to submit transactions');
    }
  }

  // ===========================================
  // PRIVATE HELPER METHODS
  // ===========================================

  /**
   * Process a single CSV record into a ParsedTransaction
   */
  private async processTransaction(
    record: string[],
    template: any,
    userId: number
  ): Promise<ParsedTransactionType> {
    // Parse fields based on template column configuration
    const description = this.parseDescription(record, template);
    const matchKey = this.createMatchKey(description);
    const amount = this.parseAmount(record, template);
    const date = this.parseTransactionDate(record, template);
    const bankAccount = record[template.bankAccountColumn - 1]?.trim() || '';

    // Check for exact match
    logger.info(`Looking for match with key: "${matchKey}" for user ${userId}`);
    const existingTransaction = await transactionMatchRepository.findByMatchKey(matchKey, userId);
    logger.info(`Found existing transaction:`, existingTransaction ? 'YES' : 'NO');
    
    const parsedTransaction: ParsedTransactionType = {
      templateId: template.id,
      userId,
      date: date.toISOString(),
      value: amount,
      currency: 'AUD', // TODO: Make this configurable
      description,
      matchKey,
      bankAccount,
      match: null
    };

    // If exact match found, include match details
    if (existingTransaction?.match) {
      parsedTransaction.match = {
        id: existingTransaction.match.id,
        category: {
          id: existingTransaction.match.category.id,
          name: existingTransaction.match.category.name,
          type: existingTransaction.match.category.type,
          group: {
            id: existingTransaction.match.category.group.id,
            name: existingTransaction.match.category.group.name,
          }
        },
        words: existingTransaction.match.words,
        confidence: 100 // Exact match
      };
    }

    return parsedTransaction;
  }

  /**
   * Parse and normalize description from CSV record
   */
  private parseDescription(record: string[], template: any): string {
    const rawDescription = record[template.descriptionColumn - 1]?.trim() || '';
    
    // Normalize: trim, remove multiple spaces, convert to uppercase
    return rawDescription
      .replace(/\s+/g, ' ')
      .trim()
      .toUpperCase();
  }

  /**
   * Create consistent match key from description
   */
  private createMatchKey(description: string): string {
    // Convert to lowercase and normalize for matching
    return description.toLowerCase();
  }

  /**
   * Parse amount from CSV record based on template configuration
   */
  private parseAmount(record: string[], template: any): number {
    let amountStr = '';

    if (template.hasSingleAmountColumn) {
      amountStr = record[template.amountColumn - 1]?.trim() || '0';
    } else {
      // Check credit column first, then debit
      const creditAmount = record[template.creditColumn - 1]?.trim();
      const debitAmount = record[template.debitColumn - 1]?.trim();
      
      if (creditAmount && creditAmount !== '0' && creditAmount !== '') {
        amountStr = creditAmount;
      } else if (debitAmount && debitAmount !== '0' && debitAmount !== '') {
        amountStr = debitAmount;
      } else {
        amountStr = '0';
      }
    }

    // Remove any non-numeric characters except decimal point and negative sign
    const cleanAmount = amountStr.replace(/[^\d.-]/g, '');
    const amount = parseFloat(cleanAmount);
    
    if (isNaN(amount)) {
      throw new Error(`Invalid amount: ${amountStr}`);
    }

    return amount;
  }

  /**
   * Parse transaction date from CSV record
   */
  private parseTransactionDate(record: string[], template: any): Date {
    const dateStr = record[template.dateColumn - 1]?.trim();
    if (!dateStr) {
      throw new Error('Missing transaction date');
    }

    // Use shared date parsing utility with template's date format
    const parsedDate = parseDate(dateStr, template.dateFormat);
    if (!parsedDate) {
      throw new Error(`Invalid date format: ${dateStr} with format ${template.dateFormat}`);
    }

    return parsedDate;
  }

  /**
   * Format database transaction to response format
   */
  private formatTransactionResponse(transaction: any): ParsedTransactionType {
    return {
      id: transaction.id,
      templateId: transaction.templateId,
      userId: transaction.userId,
      date: transaction.transactionDate.toISOString(),
      value: parseFloat(transaction.value.toString()),
      currency: transaction.currency,
      description: transaction.description,
      matchKey: transaction.matchKey,
      bankAccount: transaction.bankAccount,
      match: transaction.match ? {
        id: transaction.match.id,
        category: {
          id: transaction.match.category.id,
          name: transaction.match.category.name,
          type: transaction.match.category.type,
          group: {
            id: transaction.match.category.group.id,
            name: transaction.match.category.group.name,
          }
        },
        words: transaction.match.words,
        confidence: 100
      } : null
    };
  }
}

// Export singleton instance
export const uploadService = new UploadService(); 