# Guide: Importing Shared Component from Git Repository

## Option 1: Direct Git Dependency (Recommended for Private Repos)

### Steps:

1. **Add the dependency to package.json:**
   ```json
   "dependencies": {
     "your-shared-component": "git+https://github.com/username/repo-name.git#branch-name"
   }
   ```
   
   Or for a specific commit/tag:
   ```json
   "your-shared-component": "git+https://github.com/username/repo-name.git#v1.0.0"
   ```

2. **Install the dependency:**
   ```bash
   npm install
   ```

3. **Configure Vite to handle the shared component:**
   - Update `vite.config.ts` to resolve the package properly
   - May need to add alias or configure build options

4. **Import in your code:**
   ```typescript
   import { ComponentName } from 'your-shared-component'
   ```

### Prerequisites for Shared Component Repo:
- Must have a `package.json` with proper `main` or `exports` field
- Should be built/compiled or have source files accessible
- TypeScript definitions should be included if using TypeScript

---

## Option 2: Git Submodule (For Development Workflow)

### Steps:

1. **Add as submodule:**
   ```bash
   git submodule add https://github.com/username/repo-name.git src/shared-components
   ```

2. **Initialize submodules:**
   ```bash
   git submodule update --init --recursive
   ```

3. **Configure Vite to resolve the local path:**
   - Add alias in `vite.config.ts`

4. **Import directly:**
   ```typescript
   import { ComponentName } from 'src/shared-components'
   ```

---

## Option 3: npm/yarn Link (For Local Development)

### Steps:

1. **In the shared component repo:**
   ```bash
   npm link
   ```

2. **In tebo-design project:**
   ```bash
   npm link your-shared-component-name
   ```

3. **Import as normal package**

---

## Option 4: Publish as npm Package

1. Publish the shared component to npm (or private registry)
2. Install via `npm install your-shared-component`
3. Import normally

---

## Recommended Setup for Your Project

Based on your Vite + TypeScript setup, **Option 1 (Direct Git Dependency)** is recommended.

### Additional Configuration Needed:

1. **Update vite.config.ts** - May need to configure how Vite handles the git dependency
2. **Update tsconfig.json** - May need path mappings for TypeScript resolution
3. **Ensure shared component has proper exports** - Check the shared repo's package.json structure


