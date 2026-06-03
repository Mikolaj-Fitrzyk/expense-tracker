import { Router } from 'express';
import { categoryRepository, groupRepository } from '../db/repository';
import { CreateCategoryRequest, UpdateCategoryRequest, IdParam } from '../../../shared/src/validation';
import { logger } from '../lib/logger';

const router = Router();

// ===========================================
// GET /categories
// ===========================================

router.get('/', async (req, res) => {
  try {
    // TODO: Get user from auth token - for now using hardcoded user ID 1
    const userId = 1;

    const categories = await categoryRepository.getCategoriesByUserId(userId);

    logger.info(`[${userId}] Found ${categories.length} categories`);
    res.json(categories);
  } catch (error) {
    logger.error('Error fetching categories:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ===========================================
// POST /categories
// ===========================================

router.post('/', async (req, res) => {
  try {
    // Validate request body
    const validationResult = CreateCategoryRequest.safeParse(req.body);
    if (!validationResult.success) {
      logger.warn('Invalid category creation request:', validationResult.error.errors[0]?.message);
      res.status(400).json({ error: validationResult.error.errors[0]?.message || 'Invalid request data' });
      return;
    }
    
    const { groupId, name, type } = validationResult.data;
    
    // TODO: Get user from auth token - for now using hardcoded user ID 1
    const userId = 1;

    // Check if group exists and belongs to user
    const group = await groupRepository.getGroupByIdAndUserId(groupId, userId);

    if (!group) {
      logger.warn(`Invalid group ID for category creation: ${groupId}`);
      res.status(400).json({ error: 'Invalid group ID' });
      return;
    }

    // Create category
    const category = await categoryRepository.createCategory({
      userId,
      groupId,
      name,
      type,
    });

    logger.info(`[${userId}] Created new category [${category.id}:${category.name}]`);
    res.status(201).json(category);
  } catch (error) {
    logger.error('Error creating category:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ===========================================
// GET /categories/:id
// ===========================================

router.get('/:id', async (req, res) => {
  try {
    // Validate path parameter
    const validationResult = IdParam.safeParse(req.params);
    if (!validationResult.success) {
      logger.warn('Invalid category ID:', validationResult.error.errors[0]?.message);
      res.status(400).json({ error: 'Invalid category ID' });
      return;
    }
    
    const { id } = validationResult.data;
    
    // TODO: Get user from auth token - for now using hardcoded user ID 1
    const userId = 1;
    
    const category = await categoryRepository.getCategoryByIdAndUserId(id, userId);

    if (!category) {
      logger.warn(`Category not found: ${id}`);
      res.status(404).json({ error: 'Category not found' });
      return;
    }

    res.json(category);
  } catch (error) {
    logger.error('Error fetching category:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ===========================================
// PATCH /categories/:id
// ===========================================

router.patch('/:id', async (req, res) => {
  try {
    // Validate path parameter
    const idValidationResult = IdParam.safeParse(req.params);
    if (!idValidationResult.success) {
      logger.warn('Invalid category ID for update:', idValidationResult.error.errors[0]?.message);
      res.status(400).json({ error: 'Invalid category ID' });
      return;
    }
    
    // Validate request body
    const bodyValidationResult = UpdateCategoryRequest.safeParse(req.body);
    if (!bodyValidationResult.success) {
      logger.warn('Invalid category update request:', bodyValidationResult.error.errors[0]?.message);
      res.status(400).json({ error: bodyValidationResult.error.errors[0]?.message || 'Invalid request data' });
      return;
    }
    
    const { id } = idValidationResult.data;
    const { name } = bodyValidationResult.data;
    
    // TODO: Get user from auth token - for now using hardcoded user ID 1
    const userId = 1;

    // Update category (user-scoped for security)
    const category = await categoryRepository.updateCategory(id, userId, { name });

    if (!category) {
      logger.warn(`Category not found for update: ${id}`);
      res.status(404).json({ error: 'Category not found' });
      return;
    }

    logger.info(`Updated category [${category.id}] name to: ${category.name}`);
    res.json(category);
  } catch (error) {
    logger.error('Error updating category:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export { router as categoryRoutes }; 