import { Router } from 'express';
import { templateRepository } from '../db/repository';
import { CreateTemplateRequest, IdParam } from '../../../shared/src/validation';
import { logger } from '../lib/logger';

const router = Router();

// ===========================================
// GET /templates
// ===========================================

router.get('/', async (req, res) => {
  try {
    // TODO: Get user from auth token - for now using hardcoded user ID 1
    const userId = 1;

    const templates = await templateRepository.getTemplatesByUserId(userId);

    res.json(templates);
  } catch (error) {
    logger.error('Error fetching templates:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ===========================================
// GET /templates/:id
// ===========================================

router.get('/:id', async (req, res) => {
  try {
    // Validate path parameter
    const result = IdParam.safeParse(req.params);
    
    if (!result.success) {
      res.status(400).json({ error: 'Invalid template ID' });
      return;
    }
    
    const { id } = result.data;
    
    // TODO: Get user from auth token - for now using hardcoded user ID 1
    const userId = 1;
    
    const template = await templateRepository.getTemplateByIdAndUserId(id, userId);

    if (!template) {
      res.status(404).json({ error: 'Template not found' });
      return;
    }

    res.json(template);
  } catch (error) {
    logger.error('Error fetching template:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ===========================================
// POST /templates
// ===========================================

router.post('/', async (req, res) => {
  try {
    // Validate request body
    const result = CreateTemplateRequest.safeParse(req.body);
    
    if (!result.success) {
      // Handle specific validation errors
      const firstError = result.error.errors[0];
      if (firstError?.message === 'Required') {
        res.status(400).json({ error: 'Required fields are missing' });
        return;
      }
      if (firstError?.path.includes('name') && req.body.name === '') {
        res.status(400).json({ error: 'Template name cannot be empty' });
        return;
      }
      if (firstError?.message.includes('nonnegative')) {
        res.status(400).json({ error: 'Column numbers must be non-negative' });
        return;
      }
      res.status(400).json({ error: firstError?.message || 'Invalid request data' });
      return;
    }
    
    const templateData = result.data;
    
    // TODO: Get user from auth token - for now using hardcoded user ID 1
    const userId = 1;

    // Create template
    const template = await templateRepository.createTemplate({
      userId,
      ...templateData,
    });

    res.status(201).json(template);
  } catch (error) {
    logger.error('Error creating template:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export { router as templateRoutes }; 