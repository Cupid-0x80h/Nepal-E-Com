# Environment Variables Setup Guide

This guide will walk you through creating and configuring the `.env` files required for NepalECom.

---

## Table of Contents

1. [What are .env files?](#what-are-env-files)
2. [Backend .env Setup](#backend-env-setup)
3. [Frontend .env.local Setup](#frontend-envlocal-setup)
4. [Where to Get Each Value](#where-to-get-each-value)
5. [Verification and Testing](#verification-and-testing)

---

## What are .env files?

Environment variables (`.env` files) store sensitive configuration data like API keys, database URLs, and secrets. These files are:
- **Never committed to git** (already in `.gitignore`)
- **Required for the application to run**
- **Different for development and production**

**Important**: Replace all placeholder values with your actual credentials!

---

## Backend .env Setup

### Location
Create the file at: `backend/.env`

### Step 1: Create the File

```bash
cd backend
touch .env
```

Or copy from the template:
```bash
cp env.template .env
```

### Step 2: Required Variables

Open `backend/.env` and configure these variables:

#### Supabase Configuration (REQUIRED)

```env
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
```

**How to get these values:**
1. Go to https://supabase.com and login
2. Select your project (or create a new one)
3. Click on **Settings** (gear icon) → **API**
4. Copy:
   - **Project URL** → `SUPABASE_URL`
   - **anon public** key → `SUPABASE_ANON_KEY`
   - **service_role** key → `SUPABASE_SERVICE_ROLE_KEY` (⚠️ Keep this secret!)

#### JWT Secret (REQUIRED)

```env
JWT_SECRET=your_jwt_secret_key_here_make_it_long_and_random
```

**How to generate:**
```bash
# Option 1: Using OpenSSL
openssl rand -base64 32

# Option 2: Using Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"

# Option 3: Use any long random string (at least 32 characters)
```

**Example output:**
```
JWT_SECRET=aB3xK9mP2qR5sT8vW1yZ4bC7eF0hJ3lN6oQ9rU2tV5wX8yZ1aB4cD7eF0gH
```

#### Backend Configuration (REQUIRED)

```env
PORT=5000
NODE_ENV=development
NEXT_PUBLIC_API_URL=http://localhost:5000/api
FRONTEND_URL=http://localhost:3000
```

These are usually fine as default values unless you need to change the port.

#### Payment Gateway Configuration (OPTIONAL for development)

**Esewa:**
```env
ESEWA_MERCHANT_ID=your_esewa_merchant_id
ESEWA_SECRET_KEY=your_esewa_secret_key
ESEWA_URL=https://uat.esewa.com.np/epay/main
ESEWA_VERIFY_URL=https://uat.esewa.com.np/epay/transrec
```

**How to get Esewa credentials:**
1. Go to https://developer.esewa.com.np/
2. Sign up for a developer account
3. Create a test merchant account
4. Copy your Merchant ID and Secret Key from the dashboard
5. For production, replace UAT URLs with production URLs

**Khalti:**
```env
KHALTI_PUBLIC_KEY=your_khalti_public_key
KHALTI_SECRET_KEY=your_khalti_secret_key
```

**How to get Khalti credentials:**
1. Go to https://khalti.com/merchant/
2. Sign up for a merchant account
3. Navigate to Settings → API Keys
4. Copy your Public Key and Secret Key
5. Use test keys for development, production keys for live site

**Note**: You can leave payment gateway values as placeholders if you're not testing payments yet.

### Complete Backend .env Example

```env
# Supabase Configuration
SUPABASE_URL=https://abcdefghijklmnop.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTYxNjIzOTAyMiwiZXhwIjoxOTMxODE1MDIyfQ.example
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoic2VydmljZV9yb2xlIiwiaWF0IjoxNjE2MjM5MDIyLCJleHAiOjE5MzE4MTUwMjJ9.example

# JWT Secret
JWT_SECRET=aB3xK9mP2qR5sT8vW1yZ4bC7eF0hJ3lN6oQ9rU2tV5wX8yZ1aB4cD7eF0gH

# Backend Configuration
PORT=5000
NODE_ENV=development
NEXT_PUBLIC_API_URL=http://localhost:5000/api
FRONTEND_URL=http://localhost:3000

# Payment Gateways (Optional for development)
ESEWA_MERCHANT_ID=EPAYTEST
ESEWA_SECRET_KEY=8gBm/:&EnhH.1/q\"
ESEWA_URL=https://uat.esewa.com.np/epay/main
ESEWA_VERIFY_URL=https://uat.esewa.com.np/epay/transrec

KHALTI_PUBLIC_KEY=test_public_key_12345
KHALTI_SECRET_KEY=test_secret_key_67890
```

---

## Frontend .env.local Setup

### Location
Create the file at: `frontend/.env.local`

### Step 1: Create the File

```bash
cd frontend
touch .env.local
```

Or copy from the template:
```bash
cp env.local.template .env.local
```

### Step 2: Required Variables

Open `frontend/.env.local` and configure:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

**Important Notes:**
- In Next.js, only variables prefixed with `NEXT_PUBLIC_` are exposed to the browser
- Change `http://localhost:5000` if your backend runs on a different port
- For production, use your actual backend URL:
  ```env
  NEXT_PUBLIC_API_URL=https://api.yourdomain.com/api
  ```

### Complete Frontend .env.local Example

```env
# Backend API URL
NEXT_PUBLIC_API_URL=http://localhost:5000/api

# Optional: Additional frontend variables
# NEXT_PUBLIC_APP_NAME=NepalECom
# NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## Where to Get Each Value

### 1. Supabase Credentials

**Step-by-step:**

1. **Create/Login to Supabase**
   - Go to https://supabase.com
   - Sign up or login

2. **Create a New Project** (if you don't have one)
   - Click "New Project"
   - Choose organization
   - Enter project name: "NepalECom"
   - Set a database password (save it!)
   - Choose a region closest to you
   - Click "Create new project"
   - Wait 2-3 minutes for project to initialize

3. **Get API Credentials**
   - In your project dashboard, click **Settings** (⚙️ icon in sidebar)
   - Click **API** in the settings menu
   - You'll see:
     - **Project URL** → This is your `SUPABASE_URL`
     - **anon public** key → This is your `SUPABASE_ANON_KEY`
     - **service_role** key → This is your `SUPABASE_SERVICE_ROLE_KEY`

4. **Set Up Database Schema**
   - Click **SQL Editor** in the sidebar
   - Copy the contents of `backend/database/schema.sql`
   - Paste into the SQL editor
   - Click "Run" to execute
   - Verify tables were created in the **Table Editor**

### 2. JWT Secret

**Generate a secure random secret:**

**On Linux/Mac:**
```bash
openssl rand -base64 32
```

**On Windows (PowerShell):**
```powershell
-join ((48..57) + (65..90) + (97..122) | Get-Random -Count 32 | % {[char]$_})
```

**Or use an online generator:**
- Visit https://randomkeygen.com/
- Use "CodeIgniter Encryption Keys" - copy a 256-bit key

**Important**: 
- Make it long (at least 32 characters)
- Use a mix of letters, numbers, and special characters
- Don't share this key publicly
- Use different keys for development and production

### 3. Payment Gateway Credentials

#### Esewa (Optional)

**For Development/Testing:**
1. Go to https://developer.esewa.com.np/
2. Sign up for a developer account
3. Apply for a test merchant account
4. Once approved, you'll get:
   - Merchant ID
   - Secret Key
5. Use test URLs (already in template):
   - `ESEWA_URL=https://uat.esewa.com.np/epay/main`
   - `ESEWA_VERIFY_URL=https://uat.esewa.com.np/epay/transrec`

**For Production:**
- Apply for a production merchant account
- Replace UAT URLs with production URLs
- Update merchant ID and secret key

#### Khalti (Optional)

**For Development/Testing:**
1. Go to https://khalti.com/
2. Sign up for a merchant account
3. Navigate to **Dashboard** → **Settings** → **API Keys**
4. Generate test keys:
   - Public Key (starts with `test_` or `live_`)
   - Secret Key
5. Copy both keys

**For Production:**
- Generate production keys (live keys)
- Update the values in `.env`

**Note**: You can develop and test the application without payment credentials. Payments won't work, but everything else will function normally.

---

## Verification and Testing

### Step 1: Verify File Locations

Make sure files exist:
```bash
# Check backend .env
ls -la backend/.env

# Check frontend .env.local
ls -la frontend/.env.local
```

### Step 2: Validate Backend .env

```bash
cd backend
node -e "
require('dotenv').config();
const required = ['SUPABASE_URL', 'SUPABASE_ANON_KEY', 'SUPABASE_SERVICE_ROLE_KEY', 'JWT_SECRET'];
const missing = required.filter(key => !process.env[key] || process.env[key].includes('your_'));
if (missing.length > 0) {
  console.error('❌ Missing or incomplete variables:', missing.join(', '));
  process.exit(1);
} else {
  console.log('✅ All required variables are set!');
}
"
```

### Step 3: Test Backend Connection

```bash
cd backend
npm install  # If not already done
npm start
```

You should see:
```
Server is running on port 5000
```

If you see errors, check:
- ✅ All Supabase variables are correct
- ✅ No typos in variable names
- ✅ No extra spaces or quotes around values
- ✅ JWT_SECRET is set

### Step 4: Test Frontend Connection

```bash
cd frontend
npm install  # If not already done
npm run dev
```

You should see:
```
ready - started server on 0.0.0.0:3000
```

Open http://localhost:3000 in your browser. If you see connection errors:
- ✅ Check `NEXT_PUBLIC_API_URL` matches your backend URL
- ✅ Make sure backend is running
- ✅ Check browser console for errors

### Step 5: Test Database Connection

1. Start the backend server
2. Try to register a new user at http://localhost:3000/register
3. Check Supabase Dashboard → Table Editor → `users` table
4. You should see the new user record

If registration fails:
- ✅ Verify Supabase credentials are correct
- ✅ Check that database schema was executed
- ✅ Verify tables exist in Supabase Table Editor

---

## Common Issues and Solutions

### Issue: "Missing environment variable"

**Solution**: 
- Make sure the variable name matches exactly (case-sensitive)
- Check for extra spaces: `SUPABASE_URL = value` ❌ vs `SUPABASE_URL=value` ✅
- Remove quotes if you added them: `SUPABASE_URL="value"` ❌ vs `SUPABASE_URL=value` ✅

### Issue: "Cannot connect to Supabase"

**Solution**:
- Verify `SUPABASE_URL` format: `https://xxxxx.supabase.co` (not `http://`)
- Check that your Supabase project is active
- Verify network connectivity

### Issue: "JWT secret is too weak"

**Solution**:
- Generate a longer secret (at least 32 characters)
- Use the `openssl rand -base64 32` command
- Don't use simple words or phrases

### Issue: "CORS error in frontend"

**Solution**:
- Verify `NEXT_PUBLIC_API_URL` in frontend matches backend URL
- Check backend CORS configuration
- Make sure backend is running before starting frontend

### Issue: "Payment gateway not working"

**Solution**:
- Verify you're using correct test credentials
- Check that payment gateway URLs are correct
- For Esewa, make sure you're using UAT (test) URLs in development
- Verify merchant account is active

---

## Security Best Practices

1. **Never commit .env files**
   - They're already in `.gitignore`
   - Don't add them manually to git

2. **Use different secrets for different environments**
   - Development: Use test keys
   - Production: Use production keys

3. **Rotate secrets regularly**
   - Change JWT_SECRET periodically
   - Update API keys if compromised

4. **Limit access to service_role key**
   - Only use in backend (never in frontend)
   - Don't share it publicly

5. **Use environment-specific files**
   - `.env` for local development
   - `.env.production` for production (with different values)

---

## Quick Reference Checklist

Before running the application, verify:

- [ ] `backend/.env` file exists
- [ ] `frontend/.env.local` file exists
- [ ] Supabase URL is set and correct
- [ ] Supabase anon key is set
- [ ] Supabase service_role key is set
- [ ] JWT_SECRET is generated and set
- [ ] Database schema is executed in Supabase
- [ ] Backend port matches frontend API URL
- [ ] Payment credentials (if using) are set

---

## Next Steps

After setting up environment variables:

1. ✅ Run database migrations (`backend/database/schema.sql`)
2. ✅ Start backend server (`cd backend && npm run dev`)
3. ✅ Start frontend server (`cd frontend && npm run dev`)
4. ✅ Register a test user
5. ✅ Create an admin user (update role in Supabase)
6. ✅ Test the application

---

**Need Help?** Check the main `README.md` or `SETUP.md` for more information.

