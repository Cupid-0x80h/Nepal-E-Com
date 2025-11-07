# NepalECom - Full-Stack E-Commerce Platform

A modern, responsive, multilingual e-commerce web application for Nepal, built with Next.js and Express.js.

## 🎯 Project Overview

NepalECom is a full-stack e-commerce platform inspired by Daraz, designed specifically for the Nepali market. It features a minimalist Nepali-inspired design, supports English and Nepali languages, and integrates with popular Nepali payment gateways (Esewa and Khalti).

## ✨ Features

### Frontend
- **Modern UI**: Built with Next.js and TailwindCSS
- **Dark Mode**: Toggle between light and dark themes
- **Multilingual**: English and Nepali (नेपाली) language support
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **User Features**:
  - User registration and authentication
  - Product catalog with categories
  - Shopping cart functionality
  - Wishlist
  - Product reviews and ratings
  - Order tracking
  - User profile management

### Backend
- **RESTful API**: Built with Express.js
- **Database**: Supabase (PostgreSQL)
- **Authentication**: JWT-based authentication
- **Payment Integration**: Esewa and Khalti payment gateways
- **Admin Panel**: Complete CRUD operations for products, orders, and users

### Admin Features
- Dashboard with analytics
- Product management (Create, Read, Update, Delete)
- Order management with status updates
- User management
- Sales and traffic analytics

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Supabase account (for database)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd website
   ```

2. **Set up the backend**
   ```bash
   cd backend
   npm install
   ```

3. **Set up the frontend**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Configure environment variables**

   Create a `.env` file in the backend directory:
   ```env
   SUPABASE_URL=your_supabase_url
   SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   JWT_SECRET=your_jwt_secret_key
   PORT=5000
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   ESEWA_MERCHANT_ID=your_esewa_merchant_id
   ESEWA_SECRET_KEY=your_esewa_secret_key
   KHALTI_PUBLIC_KEY=your_khalti_public_key
   KHALTI_SECRET_KEY=your_khalti_secret_key
   ```

   Create a `.env.local` file in the frontend directory:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   ```

5. **Set up the database**

   - Create a new project on Supabase
   - Run the SQL schema from `backend/database/schema.sql` in the Supabase SQL editor
   - Copy your Supabase URL and keys to the `.env` file

6. **Run the development servers**

   Backend (Terminal 1):
   ```bash
   cd backend
   npm run dev
   ```

   Frontend (Terminal 2):
   ```bash
   cd frontend
   npm run dev
   ```

7. **Access the application**

   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000/api

## 📁 Project Structure

```
website/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── supabase.js
│   │   ├── controllers/
│   │   │   ├── adminController.js
│   │   │   ├── authController.js
│   │   │   ├── cartController.js
│   │   │   ├── orderController.js
│   │   │   ├── paymentController.js
│   │   │   ├── productController.js
│   │   │   ├── reviewController.js
│   │   │   └── wishlistController.js
│   │   ├── middlewares/
│   │   │   └── auth.js
│   │   ├── routes/
│   │   │   ├── admin.js
│   │   │   ├── auth.js
│   │   │   ├── cart.js
│   │   │   ├── orders.js
│   │   │   ├── payments.js
│   │   │   ├── products.js
│   │   │   ├── reviews.js
│   │   │   └── wishlist.js
│   │   └── utils/
│   │       └── password.js
│   ├── database/
│   │   └── schema.sql
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── components/
│   │   ├── Footer.js
│   │   ├── Layout.js
│   │   ├── Navbar.js
│   │   └── ProductCard.js
│   ├── i18n/
│   │   ├── en.json
│   │   └── ne.json
│   ├── lib/
│   │   ├── api.js
│   │   ├── auth.js
│   │   ├── i18n.js
│   │   └── store.js
│   ├── pages/
│   │   ├── admin/
│   │   │   ├── dashboard.js
│   │   │   ├── orders.js
│   │   │   ├── products.js
│   │   │   └── users.js
│   │   ├── products/
│   │   │   ├── [id].js
│   │   │   └── index.js
│   │   ├── _app.js
│   │   ├── cart.js
│   │   ├── checkout.js
│   │   ├── index.js
│   │   ├── login.js
│   │   ├── profile.js
│   │   └── register.js
│   ├── styles/
│   │   └── globals.css
│   ├── next.config.js
│   ├── tailwind.config.js
│   └── package.json
└── README.md
```

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication. Users can:
- Register with email and password
- Login with email and password
- Access protected routes with valid JWT tokens

## 💳 Payment Integration

The platform integrates with two popular Nepali payment gateways:

### Esewa
- Test environment: UAT (uat.esewa.com.np)
- Production: esewa.com.np

### Khalti
- Test environment: Available
- Production: khalti.com

**Note**: For production, replace test credentials with actual merchant credentials from respective payment gateway providers.

## 🗄️ Database Schema

The database includes the following tables:
- `users` - User accounts and profiles
- `products` - Product catalog
- `orders` - Order records
- `order_items` - Order line items
- `payments` - Payment transactions
- `reviews` - Product reviews and ratings
- `wishlist` - User wishlists
- `cart` - Shopping cart items

See `backend/database/schema.sql` for the complete schema.

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update user profile

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/category/:category` - Get products by category

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:id` - Update cart item
- `DELETE /api/cart/:id` - Remove item from cart

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user's orders
- `GET /api/orders/:id` - Get order by ID
- `PUT /api/orders/:id/status` - Update order status

### Payments
- `POST /api/payments/esewa` - Initiate Esewa payment
- `POST /api/payments/esewa/verify` - Verify Esewa payment
- `POST /api/payments/khalti` - Initiate Khalti payment
- `POST /api/payments/khalti/verify` - Verify Khalti payment

### Admin
- `GET /api/admin/products` - Get all products (admin)
- `POST /api/admin/products` - Create product (admin)
- `PUT /api/admin/products/:id` - Update product (admin)
- `DELETE /api/admin/products/:id` - Delete product (admin)
- `GET /api/admin/orders` - Get all orders (admin)
- `PUT /api/admin/orders/:id/status` - Update order status (admin)
- `GET /api/admin/users` - Get all users (admin)
- `GET /api/admin/analytics` - Get analytics (admin)

## 🚀 Deployment

### Frontend (Vercel)
1. Push your code to GitHub
2. Import the project in Vercel
3. Set environment variables
4. Deploy

### Backend (Supabase or Railway)
- Deploy backend to a hosting service that supports Node.js
- Configure environment variables
- Ensure CORS is properly configured for your frontend domain

### Database (Supabase)
- Database is already hosted on Supabase
- Configure Row Level Security (RLS) policies as needed

## 🔧 Technologies Used

### Frontend
- Next.js 14
- React 18
- TailwindCSS
- Zustand (State Management)
- Axios (HTTP Client)
- React Hot Toast (Notifications)

### Backend
- Node.js
- Express.js
- Supabase (PostgreSQL)
- JWT (Authentication)
- bcryptjs (Password Hashing)

## 📝 License

This project is created as a final semester college project.

## 👥 Author

Created as part of a final semester college project.

## 📞 Support

For issues and questions, please open an issue in the repository.

---

**Note**: This is a demo project. For production use, ensure proper security measures, error handling, and testing are implemented.

