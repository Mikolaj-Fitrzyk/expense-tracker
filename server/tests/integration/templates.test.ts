import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import app from '../../src/server';
import { cleanupTestData } from './helpers/testUtils';
import { createImportTemplate } from './helpers/fakeData';

// Clean up test data before each test for isolation
beforeEach(async () => {
  await cleanupTestData();
});

describe('Templates API', () => {
  describe('GET /api/templates', () => {
    it('should return empty array when no templates exist', async () => {
      const response = await request(app)
        .get('/api/templates')
        .expect(200);

      expect(response.body).toEqual([]);
    });

    it('should return templates sorted by name', async () => {
      // Create test data
      await createImportTemplate('Zebra Bank Template', 0, 1, 2);
      await createImportTemplate('Alpha Bank Template', 1, 2, 3);

      const response = await request(app)
        .get('/api/templates')
        .expect(200);

      expect(response.body).toHaveLength(2);
      expect(response.body[0].name).toBe('Alpha Bank Template');
      expect(response.body[1].name).toBe('Zebra Bank Template');
    });

    it('should return templates with all required fields', async () => {
      const template = await createImportTemplate('Complete Template', 0, 1, 2);

      const response = await request(app)
        .get('/api/templates')
        .expect(200);

      expect(response.body).toHaveLength(1);
      expect(response.body[0]).toMatchObject({
        id: template.id,
        name: 'Complete Template',
        dateColumn: 0,
        descriptionColumn: 1,
        bankAccountColumn: 2,
        amountColumn: 3,
        hasSingleAmountColumn: true,
        dateFormat: 'DD/MM/YYYY',
        excludePatterns: []
      });
    });
  });

  describe('POST /api/templates', () => {
    it('should create a new template with valid data', async () => {
      const templateData = {
        name: 'New Bank Template',
        dateColumn: 0,
        descriptionColumn: 1,
        bankAccountColumn: 2,
        hasSingleAmountColumn: true,
        amountColumn: 3,
        dateFormat: 'DD/MM/YYYY',
        excludePatterns: ['BALANCE', 'INTEREST']
      };

      const response = await request(app)
        .post('/api/templates')
        .send(templateData)
        .expect(201);

      expect(response.body).toMatchObject({
        name: 'New Bank Template',
        dateColumn: 0,
        descriptionColumn: 1,
        bankAccountColumn: 2,
        hasSingleAmountColumn: true,
        amountColumn: 3,
        dateFormat: 'DD/MM/YYYY',
        excludePatterns: ['BALANCE', 'INTEREST']
      });
    });

    it('should create template with separate credit/debit columns', async () => {
      const templateData = {
        name: 'Credit Debit Template',
        dateColumn: 0,
        descriptionColumn: 1,
        bankAccountColumn: 2,
        hasSingleAmountColumn: false,
        creditColumn: 3,
        debitColumn: 4,
        dateFormat: 'MM/DD/YYYY',
        excludePatterns: []
      };

      const response = await request(app)
        .post('/api/templates')
        .send(templateData)
        .expect(201);

      expect(response.body).toMatchObject({
        name: 'Credit Debit Template',
        hasSingleAmountColumn: false,
        creditColumn: 3,
        debitColumn: 4,
        amountColumn: null
      });
    });

    it('should trim whitespace from template name', async () => {
      const templateData = {
        name: '  Trimmed Template Name  ',
        dateColumn: 0,
        descriptionColumn: 1,
        bankAccountColumn: 2,
        hasSingleAmountColumn: true,
        amountColumn: 3,
        dateFormat: 'DD/MM/YYYY',
        excludePatterns: []
      };

      const response = await request(app)
        .post('/api/templates')
        .send(templateData)
        .expect(201);

      expect(response.body.name).toBe('Trimmed Template Name');
    });

    it('should return 400 for missing required fields', async () => {
      const response = await request(app)
        .post('/api/templates')
        .send({})
        .expect(400);

      expect(response.body.error).toContain('Required');
    });

    it('should return 400 for empty name', async () => {
      const templateData = {
        name: '',
        dateColumn: 0,
        descriptionColumn: 1,
        bankAccountColumn: 2,
        hasSingleAmountColumn: true,
        amountColumn: 3,
        dateFormat: 'DD/MM/YYYY',
        excludePatterns: []
      };

      const response = await request(app)
        .post('/api/templates')
        .send(templateData)
        .expect(400);

      expect(response.body.error).toBe('Template name cannot be empty');
    });

    it('should return 400 for invalid column numbers', async () => {
      const templateData = {
        name: 'Invalid Template',
        dateColumn: -1, // Invalid negative column
        descriptionColumn: 1,
        bankAccountColumn: 2,
        hasSingleAmountColumn: true,
        amountColumn: 3,
        dateFormat: 'DD/MM/YYYY',
        excludePatterns: []
      };

      const response = await request(app)
        .post('/api/templates')
        .send(templateData)
        .expect(400);

      expect(response.body.error).toContain('greater than or equal to 0');
    });
  });

  describe('GET /api/templates/:id', () => {
    it('should return template by ID', async () => {
      const template = await createImportTemplate('Get By ID Template', 0, 1, 2);

      const response = await request(app)
        .get(`/api/templates/${template.id}`)
        .expect(200);

      expect(response.body).toMatchObject({
        id: template.id,
        name: 'Get By ID Template',
        dateColumn: 0,
        descriptionColumn: 1,
        bankAccountColumn: 2
      });
    });

    it('should return 404 for non-existent template', async () => {
      const response = await request(app)
        .get('/api/templates/99999')
        .expect(404);

      expect(response.body.error).toBe('Template not found');
    });

    it('should return 400 for invalid ID format', async () => {
      const response = await request(app)
        .get('/api/templates/invalid')
        .expect(400);

      expect(response.body.error).toBe('Invalid template ID');
    });
  });
}); 