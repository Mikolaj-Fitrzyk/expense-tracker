import { setupTestUser, completeCleanup } from './testUtils';

export default async function globalSetup() {
  console.log('🚀 Starting global test setup...');
  
  // Clean up any existing test data first
  await completeCleanup();
  
  // Set up the test user that all test suites will use
  await setupTestUser(); 
  
  console.log('✅ Global test setup completed');
}

export async function globalTeardown() {
  console.log('🧹 Starting global test teardown...');
  
  // Clean up all test data including the test user
  await completeCleanup();
  
  console.log('✅ Global test teardown completed');
} 