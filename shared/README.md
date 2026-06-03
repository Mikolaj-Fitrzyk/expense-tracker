# Shared Package

This package contains shared types, validation schemas, and utilities that are used across both the frontend (React) and backend (Node.js) of the expense tracker application.

**Australian Defaults**: All utilities default to Australian settings (AUD currency, en-AU locale, Sydney timezone).

## Structure

```
shared/
├── src/
│   ├── validation/     # Zod validation schemas and types
│   ├── types/         # TypeScript interfaces for database models
│   ├── utils/         # Shared utility functions
│   └── index.ts       # Main exports
├── package.json
├── tsconfig.json
└── README.md
```

## Usage

### From Backend (Node.js)

```typescript
// Import validation schemas
import { CreateCategoryRequest, CategoryResponse } from '../../../shared/src/validation';

// Import types
import { Transaction, TransactionCategory } from '../../../shared/src/types';

// Import utilities
import { formatCurrency, parseDate } from '../../../shared/src/utils';

// Examples with Australian defaults
const formatted = formatCurrency(12500); // "$125.00" in AUD
const now = nowInSydney(); // Current time in Sydney timezone
```

### From Frontend (React)

```typescript
// Import validation schemas for API requests
import { CreateCategoryRequestType, CategoryResponseType } from '../../shared/src/validation';

// Import utilities for formatting
import { formatCurrency, formatDate, formatDateTime } from '../../shared/src/utils';

// Import types
import { Transaction } from '../../shared/src/types';

// Examples with Australian defaults
const amount = formatCurrency(5000); // "$50.00" in AUD
const date = formatDate(new Date()); // "22 Jun 2025" in Sydney timezone
```

## Available Modules

### Validation (`/validation`)
- Zod schemas for all API request/response types
- Type inference from schemas
- Covers: Transactions, Categories, Groups, Templates, Upload

### Types (`/types`)
- TypeScript interfaces matching the database schema
- Models: UserAccount, Transaction, TransactionCategory, TransactionGroup, ImportTemplate, TransactionMatch

### Utils (`/utils`)
- **Currency**: Format amounts in AUD, parse currency strings, convert between cents and dollars
- **Date**: Parse custom date formats (DD/MM/YYYY default), format for display in Sydney timezone, date range utilities

## Australian Localisation

All utilities are pre-configured for Australian use:

- **Currency**: Defaults to AUD with `en-AU` formatting ($125.00)
- **Dates**: Uses `en-AU` locale and `Australia/Sydney` timezone
- **Date Parsing**: Prioritises DD/MM/YYYY format (Australian standard)
- **Timezone**: All date operations consider Sydney timezone

## Benefits

1. **Type Safety**: Shared types ensure consistency between frontend and backend
2. **Validation**: Same Zod schemas used for API validation and frontend form validation
3. **DRY Principle**: No duplication of business logic across applications
4. **Consistency**: Shared formatting functions ensure consistent user experience
5. **Maintainability**: Single source of truth for data structures
6. **Localisation**: Pre-configured for Australian market

## Development

```bash
# Type check the shared code
npm run typecheck

# Build the shared code (generates .d.ts files)
npm run build
```

## Adding New Shared Code

1. Add your code to the appropriate directory (`validation`, `types`, or `utils`)
2. Export it from the directory's `index.ts` file
3. The main `src/index.ts` will automatically include it
4. Run `npm run typecheck` to ensure no errors
5. Import in frontend/backend as needed 