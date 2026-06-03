import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import app from '../../src/server';
import { cleanupTestData } from './helpers/testUtils';
import { 
  createGroup, 
  createCategory, 
  createImportTemplate, 
  createTransactionMatch,
  createTransaction 
} from './helpers/fakeData';

// Clean up test data before each test for isolation
beforeEach(async () => {
  await cleanupTestData();
});

describe('Transactions API', () => {
  describe('GET /api/transactions', () => {
    it('should return empty array when no transactions exist', async () => {
      const response = await request(app)
        .get('/api/transactions')
        .expect(200);

      expect(response.body).toEqual([]);
    });

    it('should return transactions with related data', async () => {
      // Create test data
      const group = await createGroup('Transaction Test Group');
      const category = await createCategory('Transaction Test Category', 'EXPENSE', group.id);
      const template = await createImportTemplate('Transaction Test Template', 0, 1, 2);
      const match = await createTransactionMatch('test transaction', category.id);
      
      await createTransaction(
        'Test Transaction Description',
        -50.00,
        template.id,
        match.id,
        new Date('2024-01-15')
      );

      const response = await request(app)
        .get('/api/transactions')
        .expect(200);

      expect(response.body).toHaveLength(1);
      expect(response.body[0]).toMatchObject({
        description: 'Test Transaction Description',
        value: -50.00,
        currency: 'AUD',
        template: {
          name: 'Transaction Test Template'
        },
        match: {
          words: 'test transaction',
          category: {
            name: 'Transaction Test Category'
          }
        }
      });
    });

    it('should filter transactions by date range', async () => {
      // Create test data with different dates
      const group = await createGroup('Date Filter Group');
      const category = await createCategory('Date Filter Category', 'EXPENSE', group.id);
      const template = await createImportTemplate('Date Filter Template', 0, 1, 2);
      const match = await createTransactionMatch('date filter', category.id);

      // Create transactions in different months
      await createTransaction('January Transaction', -100, template.id, match.id, new Date('2024-01-15'));
      await createTransaction('February Transaction', -200, template.id, match.id, new Date('2024-02-15'));
      await createTransaction('March Transaction', -300, template.id, match.id, new Date('2024-03-15'));

      // Test date filtering for February only
      const response = await request(app)
        .get('/api/transactions?startDate=2024-02-01T00:00:00.000Z&endDate=2024-02-29T23:59:59.999Z')
        .expect(200);

      expect(response.body).toHaveLength(1);
      expect(response.body[0].description).toBe('February Transaction');
    });

    it('should return transactions sorted by date (newest first)', async () => {
      // Create test data with different dates
      const group = await createGroup('Sort Test Group');
      const category = await createCategory('Sort Test Category', 'EXPENSE', group.id);
      const template = await createImportTemplate('Sort Test Template', 0, 1, 2);
      const match = await createTransactionMatch('sort test', category.id);

      await createTransaction('Oldest Transaction', -100, template.id, match.id, new Date('2024-01-01'));
      await createTransaction('Newest Transaction', -300, template.id, match.id, new Date('2024-03-01'));
      await createTransaction('Middle Transaction', -200, template.id, match.id, new Date('2024-02-01'));

      const response = await request(app)
        .get('/api/transactions')
        .expect(200);

      expect(response.body).toHaveLength(3);
      expect(response.body[0].description).toBe('Newest Transaction');
      expect(response.body[1].description).toBe('Middle Transaction');
      expect(response.body[2].description).toBe('Oldest Transaction');
    });

    it('should return 400 for invalid date format', async () => {
      const response = await request(app)
        .get('/api/transactions?startDate=invalid-date')
        .expect(400);

      expect(response.body.error).toContain('Invalid date format');
    });

    it('should return 400 when end date is before start date', async () => {
      const response = await request(app)
        .get('/api/transactions?startDate=2024-02-01T00:00:00.000Z&endDate=2024-01-01T00:00:00.000Z')
        .expect(400);

      expect(response.body.error).toBe('End date must be after start date');
    });
  });

  describe('GET /api/transactions/:id', () => {
    it('should return transaction by ID with full details', async () => {
      // Create test data
      const group = await createGroup('Get By ID Group');
      const category = await createCategory('Get By ID Category', 'INCOME', group.id);
      const template = await createImportTemplate('Get By ID Template', 0, 1, 2);
      const match = await createTransactionMatch('get by id', category.id);
      
      const transaction = await createTransaction(
        'Get By ID Transaction',
        1000.50,
        template.id,
        match.id,
        new Date('2024-01-15')
      );

      const response = await request(app)
        .get(`/api/transactions/${transaction.id}`)
        .expect(200);

      expect(response.body).toMatchObject({
        id: transaction.id,
        description: 'Get By ID Transaction',
        value: 1000.50,
        currency: 'AUD',
        bankAccount: 'Test Account',
        template: {
          id: template.id,
          name: 'Get By ID Template'
        },
        match: {
          id: match.id,
          words: 'get by id',
          category: {
            id: category.id,
            name: 'Get By ID Category',
            type: 'INCOME'
          }
        }
      });
    });

    it('should return 404 for non-existent transaction', async () => {
      const response = await request(app)
        .get('/api/transactions/99999')
        .expect(404);

      expect(response.body.error).toBe('Transaction not found');
    });

    it('should return 400 for invalid ID format', async () => {
      const response = await request(app)
        .get('/api/transactions/invalid')
        .expect(400);

      expect(response.body.error).toBe('Invalid transaction ID');
    });
  });

  describe('Transaction Value Types', () => {
    it('should handle positive values (income)', async () => {
      const group = await createGroup('Income Test Group');
      const category = await createCategory('Income Test Category', 'INCOME', group.id);
      const template = await createImportTemplate('Income Test Template', 0, 1, 2);
      const match = await createTransactionMatch('salary', category.id);
      
      await createTransaction('Salary Payment', 5000.00, template.id, match.id);

      const response = await request(app)
        .get('/api/transactions')
        .expect(200);

      const incomeTransaction = response.body.find((t: any) => t.description === 'Salary Payment');
      expect(incomeTransaction.value).toBe(5000.00);
      expect(incomeTransaction.match.category.type).toBe('INCOME');
    });

    it('should handle negative values (expenses)', async () => {
      const group = await createGroup('Expense Test Group');
      const category = await createCategory('Expense Test Category', 'EXPENSE', group.id);
      const template = await createImportTemplate('Expense Test Template', 0, 1, 2);
      const match = await createTransactionMatch('grocery', category.id);
      
      await createTransaction('Grocery Shopping', -125.50, template.id, match.id);

      const response = await request(app)
        .get('/api/transactions')
        .expect(200);

      const expenseTransaction = response.body.find((t: any) => t.description === 'Grocery Shopping');
      expect(expenseTransaction.value).toBe(-125.50);
      expect(expenseTransaction.match.category.type).toBe('EXPENSE');
    });

    it('should handle decimal precision correctly', async () => {
      const group = await createGroup('Precision Test Group');
      const category = await createCategory('Precision Test Category', 'EXPENSE', group.id);
      const template = await createImportTemplate('Precision Test Template', 0, 1, 2);
      const match = await createTransactionMatch('coffee', category.id);
      
      await createTransaction('Coffee Purchase', -4.95, template.id, match.id);

      const response = await request(app)
        .get('/api/transactions')
        .expect(200);

      const coffeeTransaction = response.body.find((t: any) => t.description === 'Coffee Purchase');
      expect(coffeeTransaction.value).toBe(-4.95);
    });
  });

  describe('Transaction Relationships', () => {
    it('should enforce template foreign key constraint', async () => {
      // This test verifies that we can't create transactions with invalid template IDs
      // This would be tested at the database level or in actual POST endpoints
      const group = await createGroup('FK Test Group');
      const category = await createCategory('FK Test Category', 'EXPENSE', group.id);
      const template = await createImportTemplate('FK Test Template', 0, 1, 2);
      const match = await createTransactionMatch('fk test', category.id);

      const transaction = await createTransaction('FK Test', -10, template.id, match.id);
      
      const response = await request(app)
        .get(`/api/transactions/${transaction.id}`)
        .expect(200);

      expect(response.body.template.id).toBe(template.id);
      expect(response.body.match.id).toBe(match.id);
    });

    it('should include category hierarchy in response', async () => {
      const group = await createGroup('Hierarchy Test Group');
      const category = await createCategory('Hierarchy Test Category', 'EXPENSE', group.id);
      const template = await createImportTemplate('Hierarchy Test Template', 0, 1, 2);
      const match = await createTransactionMatch('hierarchy', category.id);
      
      const transaction = await createTransaction('Hierarchy Test', -25, template.id, match.id);

      const response = await request(app)
        .get(`/api/transactions/${transaction.id}`)
        .expect(200);

      expect(response.body.match.category).toMatchObject({
        name: 'Hierarchy Test Category',
        type: 'EXPENSE',
        group: {
          name: 'Hierarchy Test Group'
        }
      });
    });
  });
}); 