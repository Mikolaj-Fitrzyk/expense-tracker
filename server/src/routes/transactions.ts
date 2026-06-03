import { Router } from 'express';
import { transactionRepository } from '../db/repository';
import { IdParam } from '../../../shared/src/validation';
import { fromISOString } from '../../../shared/src/utils';
import { logger } from '../lib/logger';
import { z } from 'zod';

const router = Router();

// Custom query schema for transactions with startDate/endDate
const TransactionQuery = z.object({
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
});

// ===========================================
// GET /transactions
// ===========================================

router.get('/', async (req, res) => {
  try {
    // Validate query parameters
    const result = TransactionQuery.safeParse(req.query);
    
    if (!result.success) {
      res.status(400).json({ error: 'Invalid date format' });
      return;
    }
    
    const { startDate, endDate } = result.data;
    
    // TODO: Get user from auth token - for now using hardcoded user ID 1
    const userId = 1;

    // Validate date range logic
    if (startDate && endDate) {
      const fromDate = new Date(startDate);
      const toDate = new Date(endDate);
      
      if (fromDate > toDate) {
        res.status(400).json({ error: 'End date must be after start date' });
        return;
      }
    }

    // Fetch transactions with optional date filtering
    const options = startDate && endDate ? {
      startDate: fromISOString(startDate),
      endDate: fromISOString(endDate),
    } : undefined;

    const transactions = await transactionRepository.getTransactionsByUserId(userId, options);

    // Convert string values to numbers for decimal fields
    const formattedTransactions = transactions.map(transaction => ({
      ...transaction,
      value: parseFloat(transaction.value.toString())
    }));

    logger.info(`[${userId}] Found ${transactions.length} transactions`);
    
    res.json(formattedTransactions);
  } catch (error) {
    logger.error('Error fetching transactions:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ===========================================
// GET /transactions/:id
// ===========================================

router.get('/:id', async (req, res) => {
  try {
    // Validate path parameter
    const result = IdParam.safeParse(req.params);
    
    if (!result.success) {
      res.status(400).json({ error: 'Invalid transaction ID' });
      return;
    }
    
    const { id } = result.data;
    
    // TODO: Get user from auth token - for now using hardcoded user ID 1
    const userId = 1;
    
    const transaction = await transactionRepository.getTransactionByIdAndUserId(id, userId);

    if (!transaction) {
      res.status(404).json({ error: 'Transaction not found' });
      return;
    }

    // Convert string value to number for decimal field
    const formattedTransaction = {
      ...transaction,
      value: parseFloat(transaction.value.toString())
    };

    res.json(formattedTransaction);
  } catch (error) {
    logger.error('Error fetching transaction:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export { router as transactionRoutes }; 