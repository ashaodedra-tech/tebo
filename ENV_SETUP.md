# Environment Variables Setup

This project uses environment variables to configure the API base URL.

## Setup Instructions

### 1. Create `.env` file

Create a `.env` file in the root of the `tebo-design` directory with the following content:

```env
# API Base URL
# This is the base URL for all API calls
# Example: https://api.example.com or https://ybr5obx5pj.execute-api.us-east-1.amazonaws.com
# Do not include trailing slash
VITE_API_BASE_URL=https://api.example.com
```

### 2. Update the Base URL

Replace `https://api.example.com` with your actual API base URL. For example:

```env
VITE_API_BASE_URL=https://ybr5obx5pj.execute-api.us-east-1.amazonaws.com
```

**Important Notes:**
- Do NOT include a trailing slash (`/`) at the end of the URL
- The base URL should be the domain only (e.g., `https://api.example.com`)
- The endpoint paths (like `/admin/userpermission/v1/getall`) are defined in `src/api/constants/api.endpoints.ts`

### 3. Environment-Specific Files

You can create different environment files for different environments:

- `.env` - Default environment variables
- `.env.local` - Local overrides (ignored by git)
- `.env.development` - Development environment
- `.env.production` - Production environment

### 4. How It Works

The base URL is configured in `src/api/httpClient.ts` and is automatically used for all API calls. The endpoints are defined in `src/api/constants/api.endpoints.ts`.

**Example:**
- Base URL: `https://api.example.com`
- Endpoint: `/admin/userpermission/v1/getall`
- Final URL: `https://api.example.com/admin/userpermission/v1/getall`

### 5. Restart Development Server

After creating or updating the `.env` file, restart your development server:

```bash
npm run dev
```

## Troubleshooting

If you see a warning in the console: `"VITE_API_BASE_URL is not set in environment variables"`, it means:

1. The `.env` file doesn't exist
2. The `.env` file is in the wrong location (should be in `tebo-design/` root)
3. The variable name is incorrect (must be `VITE_API_BASE_URL`)
4. The development server needs to be restarted


