# Quick Setup Guide

## Step 1: Install Dependencies

### Backend
```bash
cd backend
npm install
```

### Frontend
```bash
cd frontend
npm install
```

## Step 2: Set Up Supabase

1. Go to https://supabase.com and create an account
2. Create a new project
3. Go to SQL Editor and run the SQL from `backend/database/schema.sql`
4. Copy your project URL and API keys

## Step 3: Configure Environment Variables

### Backend `.env`
```
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
JWT_SECRET=your_random_secret_key_here
PORT=5000
NEXT_PUBLIC_API_URL=http://localhost:5000/api
ESEWA_MERCHANT_ID=your_esewa_merchant_id
ESEWA_SECRET_KEY=your_esewa_secret_key
KHALTI_PUBLIC_KEY=your_khalti_public_key
KHALTI_SECRET_KEY=your_khalti_secret_key
```

### Frontend `.env.local`
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## Step 4: Create an Admin User

Run this SQL in Supabase SQL Editor after registering a normal user:

```sql
UPDATE users SET role = 'admin' WHERE email = 'your-admin-email@example.com';
```

## Step 5: Run the Application

### Terminal 1 - Backend
```bash
cd backend
npm run dev
```

### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```

## Step 6: Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api

## Troubleshooting

1. **CORS Errors**: Make sure `NEXT_PUBLIC_API_URL` matches your backend URL
2. **Database Errors**: Verify Supabase connection strings are correct
3. **Payment Gateway**: Use test credentials for development
4. **Image Errors**: Products without images will show placeholder images

## Next Steps

1. Add real product images
2. Configure payment gateway credentials for production
3. Set up email notifications (optional)
4. Configure proper error logging
5. Add more product categories as needed

