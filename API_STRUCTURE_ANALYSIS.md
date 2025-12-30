# API Structure Analysis & Recommendations

## Current State

### ✅ What's Working
- API structure exists in `src/api/` folder
- Services are in `src/services/`
- Hooks are in `src/hooks/`
- React Query is properly set up
- TypeScript configuration includes `src` folder

### ❌ Issues Found

1. **Duplicate Files**
   - Files exist in both `src/` and `lib/` folders
   - TypeScript only compiles `src/` folder (not `lib/`)
   - Creates confusion about which folder to use

2. **Import Path Issues**
   - Using relative paths (`../api/httpClient`) instead of aliases
   - Harder to maintain when files move
   - No barrel exports for cleaner imports

3. **Missing Structure**
   - No index.ts files for barrel exports
   - No centralized query key factory
   - No error handling utilities

## Recommended Structure

```
src/
├── api/
│   ├── httpClient.ts          # Axios instance
│   ├── api.types.ts           # API types
│   ├── api.utils.ts           # Utilities
│   └── index.ts               # Barrel export ⭐ NEW
│
├── services/
│   ├── users.service.ts
│   └── index.ts               # Barrel export ⭐ NEW
│
├── hooks/
│   ├── useUsers.ts
│   └── index.ts               # Barrel export ⭐ NEW
│
└── types/
    ├── models.ts
    └── index.ts               # Barrel export ⭐ NEW
```

## Recommended Changes

### 1. **Use `src/` folder (Remove `lib/` duplicates)**
   - ✅ Standard React/Vite convention
   - ✅ Already configured in TypeScript
   - ✅ TypeScript will compile it

### 2. **Update Imports to Use `src/` Alias**
   ```typescript
   // Instead of: import { httpClient } from '../api/httpClient'
   // Use: import { httpClient } from 'src/api'
   ```

### 3. **Add Barrel Exports (index.ts files)**
   - Cleaner imports
   - Easier to refactor
   - Better IDE autocomplete

### 4. **Improve Error Handling**
   - Add error handling utilities
   - Better error types

## Implementation Plan

1. ✅ Keep files in `src/` folder
2. ✅ Remove `lib/` folder duplicates
3. ✅ Create barrel exports (index.ts)
4. ✅ Update imports to use `src/` alias
5. ✅ Remove `lib` alias from vite.config.ts

















