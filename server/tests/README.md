# Testing Structure

This project uses separate configurations for unit tests and integration tests to optimize testing speed and isolation.

## Test Types

### Unit Tests (`tests/unit/`)
- **Purpose**: Test pure functions, business logic, and isolated components
- **Dependencies**: No database, no external services
- **Speed**: Fast (milliseconds)
- **Parallelism**: Tests run in parallel for maximum speed
- **Mocking**: Mock external dependencies like Prisma client, APIs, etc.

**Examples of unit tests:**
- Currency formatting functions
- Date utility functions
- Validation logic
- Business rule calculations
- Pure functions from the shared package
- Service classes with mocked dependencies

### Integration Tests (`tests/integration/`)
- **Purpose**: Test API endpoints, database operations, and full request/response cycles
- **Dependencies**: Real PostgreSQL database via Docker
- **Speed**: Slower (seconds) due to database operations
- **Parallelism**: Sequential execution to avoid database conflicts
- **Real data**: Uses actual database constraints and relationships

**Examples of integration tests:**
- REST API endpoints
- Database CRUD operations
- Foreign key constraints
- Transaction behavior
- Full request/response flows

## Commands

```bash
# Run unit tests only (fast, no database setup)
npm run test:unit
npm run test:unit:watch

# Run integration tests only (with database setup)
npm run test:integration  
npm run test:integration:watch

# Run both unit and integration tests (separately)
npm test

# Run both unit and integration tests (workspace - parallel when possible)
npm run test:all
npm run test:watch

# Clean up Docker containers
npm run test:clean
```

## Configuration Strategy

- **Root config (`vitest.config.mts`)**: Workspace with both unit and integration projects
- **Individual configs**: Optimized for specific test types
- **Database setup**: Only happens for integration tests
- **Default behavior**: `npm test` runs unit tests first (fast feedback), then integration tests

## When to Use Which

### Use `npm run test:unit` when:
- Developing new business logic
- Testing pure functions  
- Quick feedback during development
- CI/CD for fast validation

### Use `npm run test:integration` when:
- Testing API endpoints
- Validating database operations
- Testing full request/response flows

### Use `npm test` when:
- You want to run both test types sequentially
- Complete validation with fast feedback first

### Use `npm run test:all` when:
- Using the workspace configuration
- Want to leverage Vitest's project optimization

## File Structure

```
tests/
├── integration/          # Integration tests with database
│   ├── helpers/
│   │   ├── testSetup.ts     # Global setup/teardown
│   │   ├── testUtils.ts     # Database utilities
│   │   └── fakeData.ts      # Test data factories
│   ├── categories.test.ts
│   ├── groups.test.ts
│   ├── transactions.test.ts
│   └── templates.test.ts
└── unit/                 # Unit tests (no database)
    └── example.test.ts
```

## Configuration Files

- `vitest.config.mts` - Default (unit tests only - fast)
- `vitest.unit.config.mts` - Explicit unit test configuration
- `vitest.integration.config.mts` - Integration test configuration with database setup

## Best Practices

1. **Start with unit tests** for new business logic
2. **Use integration tests** for API endpoints and database operations
3. **Mock external dependencies** in unit tests
4. **Keep unit tests fast** - aim for < 1ms per test
5. **Use descriptive test names** that explain the behavior being tested 