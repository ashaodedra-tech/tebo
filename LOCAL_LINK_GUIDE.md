# How to Link tebo-ui-components Locally for Development

## Option 1: Using npm link (Recommended for Local Development)

This allows you to make changes to `tebo-ui-components` and see them immediately in `tebo-design` without rebuilding.

### Steps:

1. **Build the tebo-ui-components package first:**
   ```bash
   cd ../tebo-ui-components
   npm run build
   ```

2. **Create a global link for tebo-ui-components:**
   ```bash
   cd ../tebo-ui-components
   npm link
   ```

3. **Link it in tebo-design:**
   ```bash
   cd ../tebo-design
   npm link @tebo-frontend/tebo-ui-components
   ```

4. **If you encounter module resolution issues, you may need to add this to vite.config.ts:**
   ```typescript
   resolve: {
     alias: {
       src: path.resolve(__dirname, "./src"),
       "@tebo-frontend/tebo-ui-components": path.resolve(__dirname, "../tebo-ui-components/dist"),
     },
   },
   ```

### To Unlink:
```bash
cd tebo-design
npm unlink @tebo-frontend/tebo-ui-components
npm install  # Reinstall from registry
```

---

## Option 2: Using Local File Path (Alternative)

You can directly reference the local package in `package.json`:

1. **Update tebo-design/package.json:**
   ```json
   {
     "dependencies": {
       "@tebo-frontend/tebo-ui-components": "file:../tebo-ui-components"
     }
   }
   ```

2. **Install:**
   ```bash
   cd tebo-design
   npm install
   ```

**Note:** You'll need to rebuild `tebo-ui-components` after each change:
```bash
cd ../tebo-ui-components
npm run build
```

---

## Option 3: Install from Azure DevOps Registry (Production)

If you want to use the published version from Azure DevOps:

1. **Make sure .npmrc is configured** (already done in your project)

2. **Install/Update:**
   ```bash
   cd tebo-design
   npm install @tebo-frontend/tebo-ui-components@latest
   ```

   Or to update to a specific version:
   ```bash
   npm install @tebo-frontend/tebo-ui-components@0.0.3
   ```

---

## Option 4: Watch Mode for Development

For the best development experience, you can set up watch mode:

1. **In tebo-ui-components, add a watch script** (if not already present):
   ```json
   {
     "scripts": {
       "watch": "vite build --watch"
     }
   }
   ```

2. **Run watch mode:**
   ```bash
   cd tebo-ui-components
   npm run watch
   ```

3. **In another terminal, link it:**
   ```bash
   cd tebo-ui-components
   npm link
   ```

4. **Link in tebo-design:**
   ```bash
   cd tebo-design
   npm link @tebo-frontend/tebo-ui-components
   ```

5. **Run tebo-design dev server:**
   ```bash
   cd tebo-design
   npm run dev
   ```

Now changes to `tebo-ui-components` will automatically rebuild and reflect in `tebo-design`.

---

## Troubleshooting

### Issue: "Cannot find module '@tebo-frontend/tebo-ui-components'"
- Make sure `tebo-ui-components` is built (`npm run build`)
- Check that the `dist` folder exists in `tebo-ui-components`
- Try unlinking and relinking

### Issue: "Module not found" errors in Vite
- Add the alias to `vite.config.ts` as shown in Option 1
- Restart the dev server after linking

### Issue: Changes not reflecting
- Rebuild `tebo-ui-components` after making changes
- Restart the `tebo-design` dev server
- Clear node_modules and reinstall if needed

### Issue: TypeScript errors
- Make sure `tebo-ui-components` has TypeScript definitions in `dist/index.d.ts`
- Check `tsconfig.json` includes the linked package






