# How to Install @tebo-frontend/tebo-ui-components from Azure DevOps

## Step 1: Get Your Azure DevOps Personal Access Token (PAT)

1. Go to: https://dev.azure.com/TE-BackendOffice
2. Click on your profile icon (top right) → **Security**
3. Click **New Token** or **+ New Token**
4. Fill in:
   - **Name**: `npm-package-access` (or any name)
   - **Organization**: `TE-BackendOffice`
   - **Expiration**: Choose your preferred duration
   - **Scopes**: Select **Packaging** → **Read**
5. Click **Create**
6. **Copy the token immediately** (you won't see it again!)

## Step 2: Authenticate npm with Azure DevOps

Open your terminal in the `tebo-design` folder and run:

```bash
npm login --registry=https://pkgs.dev.azure.com/TE-BackendOffice/Tebo-Frontend/_packaging/TEBO-UI-COMPONENTS/npm/registry/ --scope=@tebo-frontend
```

When prompted:
- **Username**: Your Azure DevOps username (or email)
- **Password**: Paste your Personal Access Token (PAT) from Step 1
- **Email**: Your email (can be anything, npm requires it but doesn't use it)

## Step 3: Install the Package

After authentication, run:

```bash
npm install
```

This will install `@tebo-frontend/tebo-ui-components` from Azure DevOps.

---

## Alternative: Manual Authentication (if npm login doesn't work)

If the `npm login` command doesn't work, you can manually add credentials to `.npmrc`:

1. Encode your PAT to Base64:
   ```bash
   # On Windows PowerShell:
   [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes("YOUR_PAT_HERE"))
   
   # On Mac/Linux:
   echo -n "YOUR_PAT_HERE" | base64
   ```

2. Add these lines to `.npmrc`:
   ```
   //pkgs.dev.azure.com/TE-BackendOffice/Tebo-Frontend/_packaging/TEBO-UI-COMPONENTS/npm/registry/:username=YOUR_AZURE_USERNAME
   //pkgs.dev.azure.com/TE-BackendOffice/Tebo-Frontend/_packaging/TEBO-UI-COMPONENTS/npm/registry/:_password=[BASE64_ENCODED_PAT]
   //pkgs.dev.azure.com/TE-BackendOffice/Tebo-Frontend/_packaging/TEBO-UI-COMPONENTS/npm/registry/:email=npm@example.com
   ```

   Replace:
   - `YOUR_AZURE_USERNAME` with your Azure DevOps username
   - `[BASE64_ENCODED_PAT]` with the Base64 encoded token from step 1

3. Then run `npm install`

---

## Troubleshooting

- **401 Unauthorized**: Check that your PAT has "Packaging → Read" permissions
- **404 Not Found**: Make sure the package `@tebo-frontend/tebo-ui-components` version `0.0.2` is published to Azure DevOps
- **Authentication issues**: Try regenerating your PAT and logging in again








