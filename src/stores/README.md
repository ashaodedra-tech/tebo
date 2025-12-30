# Zustand Stores

This directory contains all Zustand stores for state management.

## Structure

- `app.store.ts` - Application-wide state (loading, errors, etc.)
- `index.ts` - Barrel export for all stores

## Usage

```typescript
import { useAppStore } from 'src/stores'

function MyComponent() {
  const { isLoading, setLoading } = useAppStore()
  
  const handleClick = () => {
    setLoading(true)
    // ... do something
    setLoading(false)
  }
  
  return <div>{isLoading ? 'Loading...' : 'Ready'}</div>
}
```

## Creating a New Store

1. Create a new file: `your-store.store.ts`
2. Define your state interface and store:

```typescript
import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

interface YourState {
  // your state properties
}

export const useYourStore = create<YourState>()(
  devtools(
    (set) => ({
      // your state and actions
    }),
    { name: 'your-store-name' }
  )
)
```

3. Export it from `index.ts`

















