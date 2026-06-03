import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import app from '../../src/server';
import { cleanupTestData } from './helpers/testUtils';
import { createGroup, createCategory, createImportTemplate, createTransactionMatch } from './helpers/fakeData';
import { Buffer } from 'buffer';

// Clean up test data before each test for isolation
beforeEach(async () => {
  await cleanupTestData();
});

// ===========================================
// HELPER METHODS
// ===========================================

interface TransactionData {
  date: string;
  description: string;
  bankAccount: string;
  amount: string;
}

/**
 * Create a simple template for testing with sensible defaults
 */
const createTestTemplate = async (name: string = 'Test Template') => {
  // Default CSV structure: Date,Description,Account,Amount (columns 1,2,3,4)
  return await createImportTemplate(name, 1, 2, 3, 4);
};

/**
 * Generate CSV content from template and transaction data
 */
const generateCSV = (template: any, transactions: TransactionData[]): string => {
  // Determine the maximum column number to know how many columns we need
  const maxColumn = Math.max(
    template.dateColumn,
    template.descriptionColumn,
    template.bankAccountColumn,
    template.amountColumn || 0,
    template.creditColumn || 0,
    template.debitColumn || 0
  );
  
  // Create header row with correct column labels
  const headerRow = new Array(maxColumn).fill('');
  headerRow[template.dateColumn - 1] = 'Date';
  headerRow[template.descriptionColumn - 1] = 'Description';
  headerRow[template.bankAccountColumn - 1] = 'Account';
  
  if (template.hasSingleAmountColumn && template.amountColumn) {
    headerRow[template.amountColumn - 1] = 'Amount';
  } else {
    if (template.creditColumn) headerRow[template.creditColumn - 1] = 'Credit';
    if (template.debitColumn) headerRow[template.debitColumn - 1] = 'Debit';
  }
  
  const header = headerRow.join(',');
  
  // Generate data rows based on template column configuration
  const rows = transactions.map(tx => {
    const row = new Array(maxColumn).fill('');
    
    // Place data in correct columns according to template
    row[template.dateColumn - 1] = tx.date;
    row[template.descriptionColumn - 1] = tx.description;
    row[template.bankAccountColumn - 1] = tx.bankAccount;
    
    // Handle amount column (single amount vs credit/debit)
    if (template.hasSingleAmountColumn && template.amountColumn) {
      row[template.amountColumn - 1] = tx.amount;
    } else {
      // For credit/debit columns, put amount in credit column for simplicity
      if (template.creditColumn) {
        row[template.creditColumn - 1] = tx.amount;
      }
    }
    
    return row.join(',');
  });
  
  return [header, ...rows].join('\n');
};

describe('Upload API', () => {
  describe('POST /api/upload', () => {
    it('should return 400 when no file is uploaded', async () => {
      const response = await request(app)
        .post('/api/upload')
        .field('templateId', '1')
        .expect(400);

      expect(response.body.error).toBe('No file uploaded');
    });

    it('should return 400 when file is not CSV', async () => {
      const textContent = 'This is not a CSV file';
      
      const response = await request(app)
        .post('/api/upload')
        .field('templateId', '1')
        .attach('file', Buffer.from(textContent), 'test.txt')
        .expect(400);

      expect(response.body.error).toBe('File must be a CSV');
    });

    it('should return 400 when templateId is missing', async () => {
      const csvContent = 'Date,Description,Amount\n2025-01-01,Test,100.00';
      
      const response = await request(app)
        .post('/api/upload')
        .attach('file', Buffer.from(csvContent), 'test.csv')
        .expect(400);

      expect(response.body.error).toContain('Expected number');
    });

    it('should return 400 when templateId is invalid', async () => {
      const csvContent = 'Date,Description,Amount\n2025-01-01,Test,100.00';
      
      const response = await request(app)
        .post('/api/upload')
        .field('templateId', 'invalid')
        .attach('file', Buffer.from(csvContent), 'test.csv')
        .expect(400);

      expect(response.body.error).toContain('Expected number');
    });

    it('should return error when template does not exist', async () => {
      const csvContent = 'Date,Description,Amount\n2025-01-01,Test,100.00';
      
      const response = await request(app)
        .post('/api/upload')
        .field('templateId', '99999')
        .attach('file', Buffer.from(csvContent), 'test.csv')
        .expect(500);

      expect(response.body.error).toBe('Internal server error');
    });

    it('should process CSV and return matched/unmatched transactions', async () => {
      // Create test data
      const group = await createGroup('Test Group');
      const category = await createCategory('Test Category', 'EXPENSE', group.id);
      const template = await createTestTemplate('Test Template');
      await createTransactionMatch('woolworths melbourne', category.id);

      // Create CSV with one matched and one unmatched transaction
      const transactions: TransactionData[] = [
        {
          date: '01/01/2025',
          description: 'WOOLWORTHS MELBOURNE',
          bankAccount: 'Test Account',
          amount: '150.50'
        },
        {
          date: '02/01/2025',
          description: 'UNKNOWN MERCHANT',
          bankAccount: 'Test Account',
          amount: '75.25'
        }
      ];

      const csvContent = generateCSV(template, transactions);

      const response = await request(app)
        .post('/api/upload')
        .field('templateId', template.id.toString())
        .attach('file', Buffer.from(csvContent), 'test.csv')
        .expect(200);

      expect(response.body).toHaveProperty('matched');
      expect(response.body).toHaveProperty('unmatched');
      expect(response.body.matched).toHaveLength(1);
      expect(response.body.unmatched).toHaveLength(1);

      // Check matched transaction
      expect(response.body.matched[0]).toMatchObject({
        description: 'WOOLWORTHS MELBOURNE',
        value: 150.50,
        currency: 'AUD',
        match: {
          words: 'woolworths melbourne',
          confidence: 100
        }
      });

      // Check unmatched transaction
      expect(response.body.unmatched[0]).toMatchObject({
        description: 'UNKNOWN MERCHANT',
        value: 75.25,
        currency: 'AUD',
        match: null
      });
    });

    it('should handle CSV with different date formats', async () => {
      // Create template with different date format
      const template = await createTestTemplate('Date Format Template');
      
      const transactions: TransactionData[] = [
        {
          date: '01/01/2025', // Using DD/MM/YYYY format (template default)
          description: 'TEST TRANSACTION',
          bankAccount: 'Test Account',
          amount: '100.00'
        }
      ];

      const csvContent = generateCSV(template, transactions);

      const response = await request(app)
        .post('/api/upload')
        .field('templateId', template.id.toString())
        .attach('file', Buffer.from(csvContent), 'test.csv')
        .expect(200);

      expect(response.body.unmatched).toHaveLength(1);
      expect(response.body.unmatched[0].description).toBe('TEST TRANSACTION');
    });

    it('should handle empty CSV file', async () => {
      const template = await createTestTemplate('Empty CSV Template');
      const csvContent = generateCSV(template, []); // Header only, no transactions

      const response = await request(app)
        .post('/api/upload')
        .field('templateId', template.id.toString())
        .attach('file', Buffer.from(csvContent), 'test.csv')
        .expect(200);

      expect(response.body.matched).toHaveLength(0);
      expect(response.body.unmatched).toHaveLength(0);
    });

    it('should skip invalid transaction records', async () => {
      const template = await createTestTemplate('Invalid Records Template');
      
      // Create valid transactions 
      const validTransactions: TransactionData[] = [
        {
          date: '01/01/2025',
          description: 'VALID TRANSACTION',
          bankAccount: 'Test Account',
          amount: '100.00'
        },
        {
          date: '02/01/2025',
          description: 'VALID TRANSACTION 2',
          bankAccount: 'Test Account',
          amount: '75.50'
        }
      ];

      // Generate CSV and manually add an invalid row (missing date)
      const csvContent = generateCSV(template, validTransactions)
        .replace('01/01/2025,VALID TRANSACTION,Test Account,100.00', 
                 '01/01/2025,VALID TRANSACTION,Test Account,100.00\n,MISSING DATE,Test Account,50.00');

      const response = await request(app)
        .post('/api/upload')
        .field('templateId', template.id.toString())
        .attach('file', Buffer.from(csvContent), 'test.csv')
        .expect(200);

      // Should only process valid records
      expect(response.body.unmatched).toHaveLength(2);
      expect(response.body.unmatched[0].description).toBe('VALID TRANSACTION');
      expect(response.body.unmatched[1].description).toBe('VALID TRANSACTION 2');
    });
  });

  describe('POST /api/submit', () => {
    it('should return 400 when categorised array is missing', async () => {
      const response = await request(app)
        .post('/api/submit')
        .send({})
        .expect(400);

      expect(response.body.error).toContain('Required');
    });

    it('should return 400 when categorised is not an array', async () => {
      const response = await request(app)
        .post('/api/submit')
        .send({ categorised: 'not an array' })
        .expect(400);

      expect(response.body.error).toContain('Expected array');
    });

    it('should return success message when categorised array is empty', async () => {
      const response = await request(app)
        .post('/api/submit')
        .send({ categorised: [] })
        .expect(200);

      expect(response.body.message).toBe('No transactions to submit');
    });

    it('should submit categorized transactions and create records', async () => {
      // Create test data
      const group = await createGroup('Submit Test Group');
      const category = await createCategory('Submit Test Category', 'EXPENSE', group.id);
      const template = await createImportTemplate('Submit Test Template', 1, 2, 3);

      const transactionsToSubmit = [
        {
          templateId: template.id,
          userId: 1,
          date: '2025-01-01T00:00:00.000Z',
          value: 100.50,
          currency: 'AUD',
          description: 'TEST TRANSACTION 1',
          matchKey: 'test transaction 1',
          bankAccount: 'Test Account',
          match: {
            category: {
              id: category.id
            },
            words: 'test transaction'
          }
        }
      ];

      const response = await request(app)
        .post('/api/submit')
        .send({ categorised: transactionsToSubmit })
        .expect(200);

      expect(response.body).toHaveLength(1);
      expect(response.body[0]).toMatchObject({
        description: 'TEST TRANSACTION 1',
        value: 100.50,
        currency: 'AUD'
      });
    });

    it('should create transaction match if it does not exist', async () => {
      // Create test data
      const group = await createGroup('New Match Test Group');
      const category = await createCategory('New Match Test Category', 'EXPENSE', group.id);
      const template = await createImportTemplate('New Match Test Template', 1, 2, 3);

      const transactionsToSubmit = [
        {
          templateId: template.id,
          userId: 1,
          date: '2025-01-01T00:00:00.000Z',
          value: 200.75,
          currency: 'AUD',
          description: 'NEW TRANSACTION TYPE',
          matchKey: 'new transaction type',
          bankAccount: 'Test Account',
          match: {
            category: {
              id: category.id
            },
            words: 'new transaction pattern'
          }
        }
      ];

      const response = await request(app)
        .post('/api/submit')
        .send({ categorised: transactionsToSubmit })
        .expect(200);

      expect(response.body).toHaveLength(1);
      expect(response.body[0].description).toBe('NEW TRANSACTION TYPE');
    });

    it('should handle multiple transactions in single request', async () => {
      // Create test data
      const group = await createGroup('Multiple Submit Test Group');
      const category1 = await createCategory('Category 1', 'EXPENSE', group.id);
      const category2 = await createCategory('Category 2', 'INCOME', group.id);
      const template = await createImportTemplate('Multiple Submit Template', 1, 2, 3);

      const transactionsToSubmit = [
        {
          templateId: template.id,
          userId: 1,
          date: '2025-01-01T00:00:00.000Z',
          value: 100.00,
          currency: 'AUD',
          description: 'EXPENSE TRANSACTION',
          matchKey: 'expense transaction',
          bankAccount: 'Test Account',
          match: {
            category: { id: category1.id },
            words: 'expense pattern'
          }
        },
        {
          templateId: template.id,
          userId: 1,
          date: '2025-01-02T00:00:00.000Z',
          value: 500.00,
          currency: 'AUD',
          description: 'INCOME TRANSACTION',
          matchKey: 'income transaction',
          bankAccount: 'Test Account',
          match: {
            category: { id: category2.id },
            words: 'income pattern'
          }
        }
      ];

      const response = await request(app)
        .post('/api/submit')
        .send({ categorised: transactionsToSubmit })
        .expect(200);

      expect(response.body).toHaveLength(2);
    });

    it('should return 400 for invalid transaction structure', async () => {
      const invalidTransactions = [
        {
          // Missing required fields
          templateId: 1,
          description: 'INCOMPLETE TRANSACTION'
        }
      ];

      const response = await request(app)
        .post('/api/submit')
        .send({ categorised: invalidTransactions })
        .expect(400);

      expect(response.body.error).toContain('Required');
    });
  });
}); 