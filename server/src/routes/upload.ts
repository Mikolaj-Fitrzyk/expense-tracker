import { Router } from 'express';
import { uploadService } from '../services/uploadService';
import { UploadRequest, SubmitRequest } from '../../../shared/src/validation';
import { logger } from '../lib/logger';
import multer from 'multer';

const router = Router();

// Configure multer for file uploads
const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  }
});

// ===========================================
// POST /upload
// ===========================================

router.post('/upload', upload.single('file'), async (req, res) => {
  try {
    // Basic validation
    if (!req.file) {
      res.status(400).json({ error: 'No file uploaded' });
      return;
    }

    if (!req.file.originalname?.endsWith('.csv')) {
      res.status(400).json({ error: 'File must be a CSV' });
      return;
    }

    // Validate request body
    const validationResult = UploadRequest.safeParse(req.body);
    if (!validationResult.success) {
      logger.warn('Invalid upload request:', validationResult.error.errors[0]?.message);
      res.status(400).json({ error: validationResult.error.errors[0]?.message || 'Invalid request data' });
      return;
    }

    const { templateId } = validationResult.data;
    
    // TODO: Get user from auth token - for now using hardcoded user ID 1
    const userId = 1;

    // Process CSV upload
    const result = await uploadService.handleFileUpload(userId, templateId, req.file.buffer);

    logger.info(`[${userId}] Upload processed: ${result.matched.length} matched, ${result.unmatched.length} unmatched`);
    res.json(result);

  } catch (error) {
    logger.error('Error processing upload:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ===========================================
// POST /submit
// ===========================================

router.post('/submit', async (req, res) => {
  try {
    // Validate request body
    const validationResult = SubmitRequest.safeParse(req.body);
    if (!validationResult.success) {
      logger.warn('Invalid submit request:', validationResult.error.errors[0]?.message);
      res.status(400).json({ error: validationResult.error.errors[0]?.message || 'Invalid request data' });
      return;
    }

    const { categorised } = validationResult.data;

    if (categorised.length === 0) {
      res.json({ message: 'No transactions to submit' });
      return;
    }

    // TODO: Get user from auth token - for now using hardcoded user ID 1
    const userId = 1;

    // Submit categorized transactions
    const result = await uploadService.handleSubmit(userId, { categorised });

    logger.info(`[${userId}] Submitted ${result.length} transactions`);
    res.json(result);

  } catch (error) {
    logger.error('Error submitting transactions:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export { router as uploadRoutes }; 