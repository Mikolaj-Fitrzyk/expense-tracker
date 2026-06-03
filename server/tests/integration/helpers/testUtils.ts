import { db } from '../../../src/db/client';

// Test constants
export const TEST_USER_ID = 1;

/**
 * Global setup - creates test user once at the start of all testing
 * Called automatically when this module is first imported
 */
export const setupTestUser = async () => {
  console.log('🔧 Setting up test user...');
    await db.userAccount.create({
        data: {
        id: TEST_USER_ID,
        firstName: 'Test',
        lastName: 'User',
        email: 'test@example.com'
        }
    });
    console.log('✅ Test user created successfully');

};

/**
 * Clean all test data before each test
 * Called in beforeEach of all test suites
 */
export const cleanupTestData = async () => {
  // Delete test data in correct order (child tables first, respecting foreign keys)
  await db.transaction.deleteMany({ where: { userId: TEST_USER_ID } });
  await db.transactionMatch.deleteMany({ where: { userId: TEST_USER_ID } });
  await db.transactionCategory.deleteMany({ where: { userId: TEST_USER_ID } });
  await db.transactionGroup.deleteMany({ where: { userId: TEST_USER_ID } });
  await db.importTemplate.deleteMany({ where: { userId: TEST_USER_ID } });
  // Note: Test user is preserved for all tests
};

/**
 * Complete cleanup - removes test user and all related data
 * Called when tests are finished or process is terminating
 */
export const completeCleanup = async () => {
    console.log('🧹 Cleaning up all test data...');

    // Delete test data in correct order (child tables first, respecting foreign keys)
    await cleanupTestData()
    // Finally delete the test user
    await db.userAccount.deleteMany({ where: { id: TEST_USER_ID } });

    console.log('✅ Test data cleanup completed');
};

/**
 * Setup test environment with proper configuration
 */
export const setupTestEnvironment = () => {
  process.env.NODE_ENV = 'test';
  process.env.LOG_LEVEL = 'silent';
  process.env.ENABLE_QUERY_TIMING = 'false'; // Disable for faster tests
};

/**
 * Database connection setup for tests
 */
export const connectDatabase = async () => {
  await db.$connect();
};

/**
 * Database connection cleanup for tests
 */
export const disconnectDatabase = async () => {
  await db.$disconnect();
};

// Add process exit handler to ensure clean database disconnection
// This runs once when the Node.js process exits after all tests complete
process.on('exit', () => {
  // Note: Can't use async/await in exit handler, but we can trigger cleanup
  // and let it run in the background before disconnecting
  completeCleanup()
    .finally(() => {
      db.$disconnect().catch(() => {
        // Ignore errors during exit cleanup
      });
    })
    .catch(() => {
      // Ignore cleanup errors during exit
    });
});

// Handle process termination signals
process.on('SIGTERM', async () => {
  await completeCleanup();
  await disconnectDatabase();
  process.exit(0);
});

process.on('SIGINT', async () => {
  await completeCleanup();
  await disconnectDatabase();
  process.exit(0);
}); 