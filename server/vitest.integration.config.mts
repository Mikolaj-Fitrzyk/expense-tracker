import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    name: 'integration',
    environment: 'node',
    globalSetup: ['./tests/integration/helpers/testSetup.ts'],
    include: ['tests/integration/**/*.test.ts'],
    env: {
      NODE_ENV: 'test',
      DATABASE_URL: 'postgresql://prisma:prisma@localhost:5433/expense_tracker_test',
      LOG_LEVEL: 'silent',
      ENABLE_QUERY_TIMING: 'false'
    },
    // Run tests sequentially to avoid database conflicts
    fileParallelism: false,
    pool: 'threads',
    poolOptions: {
      threads: {
        singleThread: true
      }
    }
  }
}); 