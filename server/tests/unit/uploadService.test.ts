import { describe, it, expect, vi, beforeEach } from 'vitest';
import { UploadService } from '../../src/services/uploadService';
import { templateRepository, transactionMatchRepository } from '../../src/db/repository';
import { parseDate, fromISOString } from '../../../shared/src/utils';

// Mock the dependencies
vi.mock('../../src/db/repository', () => ({
  templateRepository: {
    getTemplateByIdAndUserId: vi.fn(),
  },
  transactionMatchRepository: {
    findByMatchKey: vi.fn(),
    getOrCreateMatch: vi.fn(),
    createManyTransactions: vi.fn(),
    getTransactionsByIds: vi.fn(),
  }
}));

vi.mock('../../../shared/src/utils', () => ({
  parseDate: vi.fn(),
  fromISOString: vi.fn(),
}));

vi.mock('../../src/lib/logger', () => ({
  logger: {
    info: vi.fn(),
    warn: vi.fn(),
    error: vi.fn(),
  }
}));

describe('UploadService', () => {
  let uploadService: UploadService;

  beforeEach(() => {
    uploadService = new UploadService();
    vi.clearAllMocks();
  });

  describe('handleFileUpload', () => {
    const mockTemplate = {
      id: 1,
      userId: 1,
      name: 'Test Template',
      createdAt: new Date(),
      updatedAt: new Date(),
      dateColumn: 1,
      descriptionColumn: 2,
      bankAccountColumn: 3,
      hasSingleAmountColumn: true,
      amountColumn: 4,
      creditColumn: null,
      debitColumn: null,
      dateFormat: 'DD/MM/YYYY',
      excludePatterns: []
    };

    it('should throw error when template not found', async () => {
      vi.mocked(templateRepository.getTemplateByIdAndUserId).mockResolvedValue(null);

      const csvBuffer = Buffer.from('Date,Description,Account,Amount\n01/01/2025,Test,Account1,100.00');

      await expect(
        uploadService.handleFileUpload(1, 999, csvBuffer)
      ).rejects.toThrow('Failed to process CSV file');

      expect(templateRepository.getTemplateByIdAndUserId).toHaveBeenCalledWith(999, 1);
    });

    it('should process CSV and return matched transactions', async () => {
      const csvBuffer = Buffer.from(`Date,Description,Account,Amount
01/01/2025,WOOLWORTHS MELBOURNE,Account1,150.50
02/01/2025,COLES SUPERMARKET,Account1,75.25`);

      const mockDate = new Date('2025-01-01');
      
      vi.mocked(templateRepository.getTemplateByIdAndUserId).mockResolvedValue(mockTemplate as any);
      vi.mocked(parseDate).mockReturnValue(mockDate);
      
      // Mock first transaction as matched
      vi.mocked(transactionMatchRepository.findByMatchKey)
        .mockResolvedValueOnce({
          id: 1,
          matchKey: 'woolworths melbourne',
          match: {
            id: 1,
            words: 'woolworths',
            category: {
              id: 1,
              name: 'Groceries',
              type: 'EXPENSE',
              group: { id: 1, name: 'Food' }
            }
          }
        } as any)
        // Mock second transaction as unmatched
        .mockResolvedValueOnce(null);

      const result = await uploadService.handleFileUpload(1, 1, csvBuffer);

      expect(result.matched).toHaveLength(1);
      expect(result.unmatched).toHaveLength(1);

      // Check matched transaction
      expect(result.matched[0]).toMatchObject({
        description: 'WOOLWORTHS MELBOURNE',
        value: 150.50,
        currency: 'AUD',
        match: {
          words: 'woolworths',
          confidence: 100,
          category: {
            id: 1,
            name: 'Groceries',
            type: 'EXPENSE'
          }
        }
      });

      // Check unmatched transaction
      expect(result.unmatched[0]).toMatchObject({
        description: 'COLES SUPERMARKET',
        value: 75.25,
        currency: 'AUD',
        match: null
      });
    });

    it('should handle CSV with credit/debit columns', async () => {
      const templateWithCreditDebit = {
        ...mockTemplate,
        hasSingleAmountColumn: false,
        creditColumn: 4,
        debitColumn: 5,
        amountColumn: null
      };

      const csvBuffer = Buffer.from(`Date,Description,Account,Credit,Debit
01/01/2025,SALARY PAYMENT,Account1,2500.00,
02/01/2025,RENT PAYMENT,Account1,,1200.00`);

      const mockDate = new Date('2025-01-01');
      
      vi.mocked(templateRepository.getTemplateByIdAndUserId).mockResolvedValue(templateWithCreditDebit as any);
      vi.mocked(parseDate).mockReturnValue(mockDate);
      vi.mocked(transactionMatchRepository.findByMatchKey).mockResolvedValue(null);

      const result = await uploadService.handleFileUpload(1, 1, csvBuffer);

      expect(result.unmatched).toHaveLength(2);
      expect(result.unmatched[0].value).toBe(2500.00);
      expect(result.unmatched[1].value).toBe(1200.00);
    });

    it('should skip records with invalid dates', async () => {
      const csvBuffer = Buffer.from(`Date,Description,Account,Amount
invalid-date,INVALID TRANSACTION,Account1,100.00
01/01/2025,VALID TRANSACTION,Account1,200.00`);

      vi.mocked(templateRepository.getTemplateByIdAndUserId).mockResolvedValue(mockTemplate as any);
      vi.mocked(parseDate)
        .mockReturnValueOnce(null) // Invalid date
        .mockReturnValueOnce(new Date('2025-01-01')); // Valid date
      vi.mocked(transactionMatchRepository.findByMatchKey).mockResolvedValue(null);

      const result = await uploadService.handleFileUpload(1, 1, csvBuffer);

      expect(result.unmatched).toHaveLength(1);
      expect(result.unmatched[0].description).toBe('VALID TRANSACTION');
    });

    it('should skip records with invalid amounts', async () => {
      const csvBuffer = Buffer.from(`Date,Description,Account,Amount
01/01/2025,INVALID AMOUNT,Account1,not-a-number
02/01/2025,VALID AMOUNT,Account1,100.50`);

      const mockDate = new Date('2025-01-01');
      
      vi.mocked(templateRepository.getTemplateByIdAndUserId).mockResolvedValue(mockTemplate as any);
      vi.mocked(parseDate).mockReturnValue(mockDate);
      vi.mocked(transactionMatchRepository.findByMatchKey).mockResolvedValue(null);

      const result = await uploadService.handleFileUpload(1, 1, csvBuffer);

      expect(result.unmatched).toHaveLength(1);
      expect(result.unmatched[0].description).toBe('VALID AMOUNT');
    });

    it('should normalize description text consistently', async () => {
      const csvBuffer = Buffer.from(`Date,Description,Account,Amount
01/01/2025,  multiple   spaces   transaction  ,Account1,100.00`);

      const mockDate = new Date('2025-01-01');
      
      vi.mocked(templateRepository.getTemplateByIdAndUserId).mockResolvedValue(mockTemplate as any);
      vi.mocked(parseDate).mockReturnValue(mockDate);
      vi.mocked(transactionMatchRepository.findByMatchKey).mockResolvedValue(null);

      const result = await uploadService.handleFileUpload(1, 1, csvBuffer);

      expect(result.unmatched[0].description).toBe('MULTIPLE SPACES TRANSACTION');
      expect(result.unmatched[0].matchKey).toBe('multiple spaces transaction');
    });
  });

  describe('handleSubmit', () => {
    it('should return empty array when no transactions to submit', async () => {
      const result = await uploadService.handleSubmit(1, { categorised: [] });

      expect(result).toEqual([]);
      expect(transactionMatchRepository.getOrCreateMatch).not.toHaveBeenCalled();
    });

    it('should create transaction matches and save transactions', async () => {
      const mockDate = new Date('2025-01-01');
      const mockMatch = {
        id: 1,
        userId: 1,
        categoryId: 1,
        words: 'test pattern'
      };

      const mockSavedTransaction = {
        id: 1,
        userId: 1,
        templateId: 1,
        transactionDate: mockDate,
        value: 100.50,
        currency: 'AUD',
        description: 'TEST TRANSACTION',
        matchKey: 'test transaction',
        bankAccount: 'Test Account',
        matchId: 1,
        match: {
          id: 1,
          words: 'test pattern',
          category: {
            id: 1,
            name: 'Test Category',
            type: 'EXPENSE',
            group: { id: 1, name: 'Test Group' }
          }
        }
      };

      const submitRequest = {
        categorised: [
          {
            templateId: 1,
            userId: 1,
            date: '2025-01-01T00:00:00.000Z',
            value: 100.50,
            currency: 'AUD',
            description: 'TEST TRANSACTION',
            matchKey: 'test transaction',
            bankAccount: 'Test Account',
            match: {
              category: { id: 1 },
              words: 'test pattern'
            }
          }
        ]
      };

      vi.mocked(fromISOString).mockReturnValue(mockDate);
      vi.mocked(transactionMatchRepository.getOrCreateMatch).mockResolvedValue(mockMatch as any);
      vi.mocked(transactionMatchRepository.createManyTransactions).mockResolvedValue([1]);
      vi.mocked(transactionMatchRepository.getTransactionsByIds).mockResolvedValue([mockSavedTransaction as any]);

      const result = await uploadService.handleSubmit(1, submitRequest);

      expect(result).toHaveLength(1);
      expect(result[0]).toMatchObject({
        id: 1,
        description: 'TEST TRANSACTION',
        value: 100.50,
        currency: 'AUD'
      });

      expect(transactionMatchRepository.getOrCreateMatch).toHaveBeenCalledWith(
        1,
        1,
        'test pattern'
      );
      expect(transactionMatchRepository.createManyTransactions).toHaveBeenCalledWith([
        {
          userId: 1,
          transactionDate: mockDate,
          value: 100.50,
          currency: 'AUD',
          description: 'TEST TRANSACTION',
          matchKey: 'test transaction',
          bankAccount: 'Test Account',
          templateId: 1,
          matchId: 1
        }
      ]);
    });

    it('should handle multiple transactions with different categories', async () => {
      const mockDate1 = new Date('2025-01-01');
      const mockDate2 = new Date('2025-01-02');
      
      const mockMatch1 = { id: 1, userId: 1, categoryId: 1, words: 'groceries' };
      const mockMatch2 = { id: 2, userId: 1, categoryId: 2, words: 'fuel' };

      const mockSavedTransactions = [
        {
          id: 1,
          userId: 1,
          templateId: 1,
          transactionDate: mockDate1,
          value: 150.00,
          currency: 'AUD',
          description: 'WOOLWORTHS',
          matchKey: 'woolworths',
          bankAccount: 'Account1',
          matchId: 1,
          match: { id: 1, words: 'groceries', category: { id: 1, name: 'Groceries', type: 'EXPENSE', group: { id: 1, name: 'Food' } } }
        },
        {
          id: 2,
          userId: 1,
          templateId: 1,
          transactionDate: mockDate2,
          value: 80.00,
          currency: 'AUD',
          description: 'BP FUEL',
          matchKey: 'bp fuel',
          bankAccount: 'Account1',
          matchId: 2,
          match: { id: 2, words: 'fuel', category: { id: 2, name: 'Fuel', type: 'EXPENSE', group: { id: 2, name: 'Transport' } } }
        }
      ];

      const submitRequest = {
        categorised: [
          {
            templateId: 1,
            userId: 1,
            date: '2025-01-01T00:00:00.000Z',
            value: 150.00,
            currency: 'AUD',
            description: 'WOOLWORTHS',
            matchKey: 'woolworths',
            bankAccount: 'Account1',
            match: {
              category: { id: 1 },
              words: 'groceries'
            }
          },
          {
            templateId: 1,
            userId: 1,
            date: '2025-01-02T00:00:00.000Z',
            value: 80.00,
            currency: 'AUD',
            description: 'BP FUEL',
            matchKey: 'bp fuel',
            bankAccount: 'Account1',
            match: {
              category: { id: 2 },
              words: 'fuel'
            }
          }
        ]
      };

      vi.mocked(fromISOString)
        .mockReturnValueOnce(mockDate1)
        .mockReturnValueOnce(mockDate2);
      vi.mocked(transactionMatchRepository.getOrCreateMatch)
        .mockResolvedValueOnce(mockMatch1 as any)
        .mockResolvedValueOnce(mockMatch2 as any);
      vi.mocked(transactionMatchRepository.createManyTransactions).mockResolvedValue([1, 2]);
      vi.mocked(transactionMatchRepository.getTransactionsByIds).mockResolvedValue(mockSavedTransactions as any);

      const result = await uploadService.handleSubmit(1, submitRequest);

      expect(result).toHaveLength(2);
      expect(transactionMatchRepository.getOrCreateMatch).toHaveBeenCalledTimes(2);
      expect(transactionMatchRepository.createManyTransactions).toHaveBeenCalledWith([
        {
          userId: 1,
          transactionDate: mockDate1,
          value: 150.00,
          currency: 'AUD',
          description: 'WOOLWORTHS',
          matchKey: 'woolworths',
          bankAccount: 'Account1',
          templateId: 1,
          matchId: 1
        },
        {
          userId: 1,
          transactionDate: mockDate2,
          value: 80.00,
          currency: 'AUD',
          description: 'BP FUEL',
          matchKey: 'bp fuel',
          bankAccount: 'Account1',
          templateId: 1,
          matchId: 2
        }
      ]);
    });

    it('should handle database errors gracefully', async () => {
      const submitRequest = {
        categorised: [
          {
            templateId: 1,
            userId: 1,
            date: '2025-01-01T00:00:00.000Z',
            value: 100.00,
            currency: 'AUD',
            description: 'ERROR TRANSACTION',
            matchKey: 'error transaction',
            bankAccount: 'Test Account',
            match: {
              category: { id: 1 },
              words: 'error pattern'
            }
          }
        ]
      };

      vi.mocked(fromISOString).mockReturnValue(new Date('2025-01-01'));
      vi.mocked(transactionMatchRepository.getOrCreateMatch).mockRejectedValue(new Error('Database error'));

      await expect(
        uploadService.handleSubmit(1, submitRequest)
      ).rejects.toThrow('Failed to submit transactions');
    });
  });
}); 