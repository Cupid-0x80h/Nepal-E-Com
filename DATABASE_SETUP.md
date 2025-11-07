# Database Setup Guide for NepalECom

This guide will help you set up the database tables in Supabase.

## Step-by-Step Instructions

### Step 1: Access Supabase SQL Editor

1. Go to https://supabase.com and log in
2. Select your project (or create a new one if you haven't)
3. In the left sidebar, click on **SQL Editor** (the database icon)

### Step 2: Run the Schema SQL

1. Click on **New Query** in the SQL Editor
2. Copy the entire contents of `backend/database/schema.sql`
3. Paste it into the SQL editor
4. Click the **Run** button (or press `Ctrl+Enter` / `Cmd+Enter`)

### Step 3: Verify Tables Were Created

1. In the left sidebar, click on **Table Editor**
2. You should see the following tables:
   - ✅ `users`
   - ✅ `products`
   - ✅ `orders`
   - ✅ `order_items`
   - ✅ `payments`
   - ✅ `reviews`
   - ✅ `wishlist`
   - ✅ `cart`

If you see all these tables, the database is set up correctly!

### Step 4: Enable UUID Extension (if needed)

If you get an error about `uuid-ossp`, run this first:

```sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
```

Then run the full schema again.

---

## Alternative: Quick Setup Script

If you prefer, you can copy and paste this complete SQL script directly into Supabase SQL Editor:

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  address TEXT,
  phone VARCHAR(20),
  role VARCHAR(10) DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at TIMESTAMP DEFAULT now()
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  stock INTEGER DEFAULT 0,
  category VARCHAR(50) NOT NULL,
  image_url TEXT,
  rating_avg DECIMAL(3,2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT now()
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  total_amount DECIMAL(10,2) NOT NULL,
  status VARCHAR(20) DEFAULT 'Pending' CHECK (status IN ('Pending', 'Processing', 'Delivered', 'Cancelled')),
  created_at TIMESTAMP DEFAULT now()
);

-- Order Items table
CREATE TABLE IF NOT EXISTS order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
  product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL,
  price DECIMAL(10,2) NOT NULL
);

-- Payments table
CREATE TABLE IF NOT EXISTS payments (
  id SERIAL PRIMARY KEY,
  order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
  method VARCHAR(20) CHECK (method IN ('Esewa', 'Khalti')),
  amount DECIMAL(10,2) NOT NULL,
  status VARCHAR(20) DEFAULT 'Pending' CHECK (status IN ('Success', 'Failed', 'Pending')),
  transaction_id VARCHAR(100),
  created_at TIMESTAMP DEFAULT now()
);

-- Reviews table
CREATE TABLE IF NOT EXISTS reviews (
  id SERIAL PRIMARY KEY,
  product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMP DEFAULT now(),
  UNIQUE(product_id, user_id)
);

-- Wishlist table
CREATE TABLE IF NOT EXISTS wishlist (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT now(),
  UNIQUE(user_id, product_id)
);

-- Cart table
CREATE TABLE IF NOT EXISTS cart (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER DEFAULT 1,
  created_at TIMESTAMP DEFAULT now(),
  UNIQUE(user_id, product_id)
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_order_items_product_id ON order_items(product_id);
CREATE INDEX IF NOT EXISTS idx_reviews_product_id ON reviews(product_id);
CREATE INDEX IF NOT EXISTS idx_wishlist_user_id ON wishlist(user_id);
CREATE INDEX IF NOT EXISTS idx_cart_user_id ON cart(user_id);
```

---

## Troubleshooting

### Error: "Could not find the table 'public.users'"

**Solution**: This means the tables haven't been created yet. Follow Step 2 above to run the schema SQL.

### Error: "extension 'uuid-ossp' does not exist"

**Solution**: 
1. Run this first: `CREATE EXTENSION IF NOT EXISTS "uuid-ossp";`
2. Then run the full schema again

### Error: "permission denied for schema public"

**Solution**: 
1. Make sure you're using the **service_role** key in your backend `.env` file
2. Or enable Row Level Security (RLS) policies in Supabase:
   - Go to **Authentication** → **Policies**
   - For each table, you may need to create policies

### Tables exist but still getting errors

**Solution**:
1. Verify you're using the correct Supabase URL and keys in `backend/.env`
2. Check that `SUPABASE_SERVICE_ROLE_KEY` is set (not just the anon key)
3. Restart your backend server after creating tables

---

## Verify Your Setup

After running the schema, test by trying to register a user. If it works, you're all set!

If you still get errors, check:
1. ✅ Tables exist in Supabase Table Editor
2. ✅ Backend `.env` has correct Supabase credentials
3. ✅ Backend server is restarted
4. ✅ Using service_role key for backend operations

---

## Next Steps

After the database is set up:
1. Try registering a new user
2. Create an admin user (update role in Supabase Table Editor)
3. Add some test products through the admin panel
4. Test the complete flow

