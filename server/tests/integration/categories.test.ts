import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import app from '../../src/server';
import { cleanupTestData } from './helpers/testUtils';
import { createGroup, createCategory } from './helpers/fakeData';

// Clean up test data before each test for isolation
beforeEach(async () => {
  await cleanupTestData();
});

describe('Categories API', () => {
  describe('GET /api/categories', () => {
    it('should return empty array when no categories exist', async () => {
      const response = await request(app)
        .get('/api/categories')
        .expect(200);

      expect(response.body).toEqual([]);
    });

    it('should return categories with group information', async () => {
      // Create test data
      const group = await createGroup('Categories Test Group');
      await createCategory('Test Category', 'EXPENSE', group.id);

      const response = await request(app)
        .get('/api/categories')
        .expect(200);

      expect(response.body).toHaveLength(1);
      expect(response.body[0]).toMatchObject({
        name: 'Test Category',
        type: 'EXPENSE',
        group: {
          name: 'Categories Test Group'
        }
      });
    });

    it('should return categories sorted by name', async () => {
      // Create test data
      const group = await createGroup('Sort Test Group');
      await createCategory('Zebra Category', 'EXPENSE', group.id);
      await createCategory('Alpha Category', 'INCOME', group.id);

      const response = await request(app)
        .get('/api/categories')
        .expect(200);

      expect(response.body).toHaveLength(2); // Only categories from this test
      // Check that categories are sorted by name
      const names = response.body.map((cat: any) => cat.name);
      expect(names).toEqual(['Alpha Category', 'Zebra Category']);
    });
  });

  describe('POST /api/categories', () => {
    it('should create a new category with valid data', async () => {
      const group = await createGroup('New Category Test Group');
      
      const categoryData = {
        groupId: group.id,
        name: 'New Valid Category',
        type: 'EXPENSE'
      };

      const response = await request(app)
        .post('/api/categories')
        .send(categoryData)
        .expect(201);

      expect(response.body).toMatchObject({
        name: 'New Valid Category',
        type: 'EXPENSE',
        groupId: group.id
      });
    });

    it('should trim whitespace from category name', async () => {
      const group = await createGroup('Trim Test Group');
      
      const categoryData = {
        groupId: group.id,
        name: '  Trimmed Category Name  ',
        type: 'EXPENSE'
      };

      const response = await request(app)
        .post('/api/categories')
        .send(categoryData)
        .expect(201);

      expect(response.body.name).toBe('Trimmed Category Name');
    });

    it('should return 400 for invalid group ID', async () => {
      const categoryData = {
        groupId: 99999,
        name: 'Invalid Group Category',
        type: 'EXPENSE'
      };

      const response = await request(app)
        .post('/api/categories')
        .send(categoryData)
        .expect(400);

      expect(response.body.error).toBe('Invalid group ID');
    });

    it('should return 400 for missing required fields', async () => {
      const response = await request(app)
        .post('/api/categories')
        .send({})
        .expect(400);

      expect(response.body.error).toContain('Required');
    });

    it('should return 400 for empty name', async () => {
      const group = await createGroup('Empty Name Test Group');
      
      const categoryData = {
        groupId: group.id,
        name: '',
        type: 'EXPENSE'
      };

      const response = await request(app)
        .post('/api/categories')
        .send(categoryData)
        .expect(400);

      expect(response.body.error).toBe('Category name cannot be empty');
    });
  });

  describe('GET /api/categories/:id', () => {
    it('should return category by ID', async () => {
      const group = await createGroup('Get By ID Test Group');
      const category = await createCategory('Get By ID Category', 'EXPENSE', group.id);

      const response = await request(app)
        .get(`/api/categories/${category.id}`)
        .expect(200);

      expect(response.body).toMatchObject({
        id: category.id,
        name: 'Get By ID Category',
        type: 'EXPENSE'
      });
    });

    it('should return 404 for non-existent category', async () => {
      const response = await request(app)
        .get('/api/categories/99999')
        .expect(404);
      
      expect(response.body.error).toBe('Category not found');
    });

    it('should return 400 for invalid ID format', async () => {
      const response = await request(app)
        .get('/api/categories/invalid')
        .expect(400);

      expect(response.body.error).toBe('Invalid category ID');
    });
  });

  describe('PATCH /api/categories/:id', () => {
    it('should update category name', async () => {
      const group = await createGroup('Update Test Group');
      const category = await createCategory('Original Name', 'EXPENSE', group.id);

      const updateData = { name: 'Updated Category Name' };

      const response = await request(app)
        .patch(`/api/categories/${category.id}`)
        .send(updateData)
        .expect(200);

      expect(response.body.name).toBe('Updated Category Name');
    });

    it('should return 404 for non-existent category', async () => {
      const updateData = { name: 'Non-existent Update' };

      const response = await request(app)
        .patch('/api/categories/99999')
        .send(updateData)
        .expect(404);

      expect(response.body.error).toBe('Category not found');
    });

    it('should return 400 for empty name', async () => {
      const group = await createGroup('Empty Update Test Group');
      const category = await createCategory('To Be Updated', 'EXPENSE', group.id);

      const updateData = { name: '' };

      const response = await request(app)
        .patch(`/api/categories/${category.id}`)
        .send(updateData)
        .expect(400);

      expect(response.body.error).toBe('Category name cannot be empty');
    });
  });
}); 