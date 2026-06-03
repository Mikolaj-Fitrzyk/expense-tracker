import { PrismaClient, Prisma } from '../generated/prisma';
import { logger } from '../lib/logger';

// Prisma log level configurations
const LOG_LEVELS = {
  all: ['query', 'info', 'warn', 'error'] as Prisma.LogLevel[],
  errors: ['error'] as Prisma.LogLevel[],
  silent: [] as Prisma.LogLevel[]
};

// Get log level from environment variable, default to 'errors'
const getLogLevel = (): Prisma.LogLevel[] => {
  const level = process.env.PRISMA_LOG_LEVEL?.toLowerCase();
  return LOG_LEVELS[level as keyof typeof LOG_LEVELS] || LOG_LEVELS.errors;
};

// Create base Prisma client
const basePrisma = new PrismaClient({
  log: getLogLevel(),
});

// Optional query performance tracking (disabled by default for better performance)
const ENABLE_QUERY_TIMING = process.env.ENABLE_QUERY_TIMING === 'true';

// Conditionally extend client with query performance tracking
export const db = ENABLE_QUERY_TIMING 
  ? basePrisma.$extends({
      query: {
        $allModels: {
          async $allOperations({ model, operation, args, query }) {
            const start = performance.now(); // Use performance.now() for better precision
            
            try {
              const result = await query(args);
              const duration = Math.round(performance.now() - start);
              logger.info(`DB Query: ${model}.${operation} took ${duration}ms`);

              return result;
            } catch (error) {
              const duration = Math.round(performance.now() - start);
              logger.error(`❌ DB Query: ${model}.${operation} failed after ${duration}ms`, error);
              throw error;
            }
          },
        },
      },
    })
  : basePrisma;

// Handle graceful shutdown
process.on('beforeExit', async () => {
  await basePrisma.$disconnect();
}); 