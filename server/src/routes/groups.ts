import { Router } from 'express';
import { groupRepository } from '../db/repository';
import { CreateGroupRequest, UpdateGroupRequest, IdParam } from '../../../shared/src/validation';
import { logger } from '../lib/logger';

const router = Router();

// ===========================================
// GET /groups
// ===========================================

router.get('/', async (req, res) => {
  try {
    // TODO: Get user from auth token - for now using hardcoded user ID 1
    const userId = 1;

    const groups = await groupRepository.getGroupsByUserId(userId);

    res.json(groups);
  } catch (error) {
    logger.error('Error fetching groups:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ===========================================
// POST /groups
// ===========================================

router.post('/', async (req, res) => {
  try {
    // Validate request body
    const validationResult = CreateGroupRequest.safeParse(req.body);
    if (!validationResult.success) {
      logger.warn('Invalid group creation request:', validationResult.error.errors[0]?.message);
      res.status(400).json({ error: validationResult.error.errors[0]?.message || 'Invalid request data' });
      return;
    }
    
    const { name } = validationResult.data;
    
    // TODO: Get user from auth token - for now using hardcoded user ID 1
    const userId = 1;

    // Create group
    const group = await groupRepository.createGroup({
      userId,
      name,
    });

    logger.info(`[${userId}] Created new group [${group.id}:${group.name}]`);
    res.status(201).json(group);
  } catch (error) {
    logger.error('Error creating group:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ===========================================
// GET /groups/:id
// ===========================================

router.get('/:id', async (req, res) => {
  try {
    // Validate path parameter
    const validationResult = IdParam.safeParse(req.params);
    if (!validationResult.success) {
      logger.warn('Invalid group ID:', validationResult.error.errors[0]?.message);
      res.status(400).json({ error: 'Invalid group ID' });
      return;
    }
    
    const { id } = validationResult.data;
    
    // TODO: Get user from auth token - for now using hardcoded user ID 1
    const userId = 1;
    
    const group = await groupRepository.getGroupByIdAndUserId(id, userId);

    if (!group) {
      logger.warn(`Group not found: ${id}`);
      res.status(404).json({ error: 'Group not found' });
      return;
    }

    res.json(group);
  } catch (error) {
    logger.error('Error fetching group:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ===========================================
// PATCH /groups/:id
// ===========================================

router.patch('/:id', async (req, res) => {
  try {
    // Validate path parameter
    const idValidationResult = IdParam.safeParse(req.params);
    if (!idValidationResult.success) {
      logger.warn('Invalid group ID for update:', idValidationResult.error.errors[0]?.message);
      res.status(400).json({ error: 'Invalid group ID' });
      return;
    }
    
    // Validate request body
    const bodyValidationResult = UpdateGroupRequest.safeParse(req.body);
    if (!bodyValidationResult.success) {
      logger.warn('Invalid group update request:', bodyValidationResult.error.errors[0]?.message);
      res.status(400).json({ error: bodyValidationResult.error.errors[0]?.message || 'Invalid request data' });
      return;
    }
    
    const { id } = idValidationResult.data;
    const { name } = bodyValidationResult.data;
    
    // TODO: Get user from auth token - for now using hardcoded user ID 1
    const userId = 1;

    // Update group (user-scoped for security)
    const group = await groupRepository.updateGroup(id, userId, { name });

    if (!group) {
      logger.warn(`Group not found for update: ${id}`);
      res.status(404).json({ error: 'Group not found' });
      return;
    }

    logger.info(`Updated group [${group.id}] name to: ${group.name}`);
    res.json(group);
  } catch (error) {
    logger.error('Error updating group:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export { router as groupRoutes }; 