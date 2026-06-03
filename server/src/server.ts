import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { logger } from './lib/logger';
import { toISOString, nowInSydney } from '../../shared/src/utils';

// Route imports
import { categoryRoutes } from './routes/categories';
import { groupRoutes } from './routes/groups';
import { transactionRoutes } from './routes/transactions';
import { templateRoutes } from './routes/templates';
import { uploadRoutes } from './routes/upload';

const app = express();
const port = process.env.PORT || 3001;

// ===========================================
// MIDDLEWARE
// ===========================================

// Request logging middleware
app.use((req, res, next) => {
  const start = Date.now();
  
  logger.info(`📨 ${req.method} ${req.url}`);
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    const emoji = res.statusCode < 400 ? '✅' : res.statusCode < 500 ? '⚠️' : '❌';
    logger.info(`${emoji} ${req.method} completed with code: ${res.statusCode} and took ${duration}ms`);
  });
  
  next();
});

// Parse JSON bodies
app.use(express.json());

// Enable CORS for frontend
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}));

// ===========================================
// ROUTES
// ===========================================

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: toISOString(nowInSydney()) });
});

// API routes
app.use('/api/categories', categoryRoutes);
app.use('/api/groups', groupRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/templates', templateRoutes);
app.use('/api', uploadRoutes);

// Catch-all route for unmatched endpoints
app.use('/*splat', (req, res) => {
  logger.warn(`Route not found: ${req.method} ${req.url}`);
  res.status(404).json({ error: 'Route not found' });
});

// ===========================================
// START SERVER
// ===========================================

app.listen(port, () => {
  logger.info(`🚀 Server running on port ${port}`);
  logger.info(`📊 Health check: http://localhost:${port}/health`);
  logger.info(`📈 API Base URL: http://localhost:${port}/api`);
});

export default app; 