import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import app from '../../src/server';
import { cleanupTestData } from './helpers/testUtils';
import { createGroup, createCategory } from './helpers/fakeData';

// Clean up test data before each test for isolation
beforeEach(async () => {
  await cleanupTestData();
});

describe('Groups API', () => {
  describe('GET /api/groups', () => {
    it('should return empty array when no groups exist', async () => {
      const response = await request(app)
        .get('/api/groups')
        .expect(200);

      expect(response.body).toEqual([]);
    });

    it('should return groups with category count', async () => {
      // Create test data
      const group = await createGroup('Groups With Count Test');
      await createCategory('Count Test Category 1', 'EXPENSE', group.id);
      await createCategory('Count Test Category 2', 'INCOME', group.id);

      const response = await request(app)
        .get('/api/groups')
        .expect(200);

      expect(response.body).toHaveLength(1);
      expect(response.body[0]).toMatchObject({
        name: 'Groups With Count Test',
        _count: {
          categories: 2
        }
      });
    });

    it('should return groups sorted by name', async () => {
      // Create additional test data
      await createGroup('Zebra Group');
      await createGroup('Alpha Group');

      const response = await request(app)
        .get('/api/groups')
        .expect(200);

      expect(response.body).toHaveLength(2); // Only from this test
      // Check that groups are sorted by name
      const names = response.body.map((group: any) => group.name);
      expect(names).toEqual(['Alpha Group', 'Zebra Group']);
    });

    it('should include empty category count for groups with no categories', async () => {
      await createGroup('Empty Group 1');
      await createGroup('Empty Group 2');

      const response = await request(app)
        .get('/api/groups')
        .expect(200);

      // Find groups with no categories
      const emptyGroups = response.body.filter((group: any) => group._count.categories === 0);
      expect(emptyGroups).toHaveLength(2); // Both groups created in this test
    });
  });

  describe('POST /api/groups', () => {
    it('should create a new group with valid data', async () => {
      const groupData = { name: 'New Valid Group' };

      const response = await request(app)
        .post('/api/groups')
        .send(groupData)
        .expect(201);

      expect(response.body).toMatchObject({
        name: 'New Valid Group',
        _count: {
          categories: 0
        }
      });
    });

    it('should trim whitespace from group name', async () => {
      const groupData = { name: '  Trimmed Group Name  ' };

      const response = await request(app)
        .post('/api/groups')
        .send(groupData)
        .expect(201);

      expect(response.body.name).toBe('Trimmed Group Name');
    });

    it('should return 400 for missing required fields', async () => {
      const response = await request(app)
        .post('/api/groups')
        .send({})
        .expect(400);

      expect(response.body.error).toContain('Required');
    });

    it('should return 400 for empty name', async () => {
      const groupData = { name: '' };

      const response = await request(app)
        .post('/api/groups')
        .send(groupData)
        .expect(400);

      expect(response.body.error).toBe('Group name cannot be empty');
    });

    it('should return 400 for whitespace-only name', async () => {
      const groupData = { name: '   ' };

      const response = await request(app)
        .post('/api/groups')
        .send(groupData)
        .expect(400);

      expect(response.body.error).toBe('Group name cannot be empty');
    });
  });

  describe('GET /api/groups/:id', () => {
    it('should return group by ID with categories', async () => {
      const group = await createGroup('Get Group By ID Test');
      await createCategory('Get By ID Category 1', 'EXPENSE', group.id);
      await createCategory('Get By ID Category 2', 'INCOME', group.id);

      const response = await request(app)
        .get(`/api/groups/${group.id}`)
        .expect(200);

      expect(response.body).toMatchObject({
        id: group.id,
        name: 'Get Group By ID Test',
        categories: expect.arrayContaining([
          expect.objectContaining({ name: 'Get By ID Category 1' }),
          expect.objectContaining({ name: 'Get By ID Category 2' })
        ])
      });
      expect(response.body.categories).toHaveLength(2);
    });

    it('should return group with empty categories array when no categories exist', async () => {
      const group = await createGroup('Empty Categories Group');

      const response = await request(app)
        .get(`/api/groups/${group.id}`)
        .expect(200);

      expect(response.body).toMatchObject({
        id: group.id,
        name: 'Empty Categories Group',
        categories: []
      });
    });

    it('should return 404 for non-existent group', async () => {
      const response = await request(app)
        .get('/api/groups/99999')
        .expect(404);

      expect(response.body.error).toBe('Group not found');
    });

    it('should return 400 for invalid ID format', async () => {
      const response = await request(app)
        .get('/api/groups/invalid')
        .expect(400);

      expect(response.body.error).toBe('Invalid group ID');
    });
  });

  describe('PATCH /api/groups/:id', () => {
    it('should update group name', async () => {
      const group = await createGroup('Original Group Name');
      const updateData = { name: 'Updated Group Name' };

      const response = await request(app)
        .patch(`/api/groups/${group.id}`)
        .send(updateData)
        .expect(200);

      expect(response.body.name).toBe('Updated Group Name');
    });

    it('should trim whitespace when updating', async () => {
      const group = await createGroup('Whitespace Update Group');
      const updateData = { name: '  Trimmed Updated Name  ' };

      const response = await request(app)
        .patch(`/api/groups/${group.id}`)
        .send(updateData)
        .expect(200);

      expect(response.body.name).toBe('Trimmed Updated Name');
    });

    it('should return 404 for non-existent group', async () => {
      const updateData = { name: 'Non-existent Update' };

      const response = await request(app)
        .patch('/api/groups/99999')
        .send(updateData)
        .expect(404);

      expect(response.body.error).toBe('Group not found');
    });

    it('should return 400 for empty name', async () => {
      const group = await createGroup('Empty Update Test');
      const updateData = { name: '' };

      const response = await request(app)
        .patch(`/api/groups/${group.id}`)
        .send(updateData)
        .expect(400);

      expect(response.body.error).toBe('Group name cannot be empty');
    });

    it('should return 400 for invalid ID format', async () => {
      const updateData = { name: 'Invalid ID Update' };

      const response = await request(app)
        .patch('/api/groups/invalid')
        .send(updateData)
        .expect(400);

      expect(response.body.error).toBe('Invalid group ID');
    });
  });
}); 