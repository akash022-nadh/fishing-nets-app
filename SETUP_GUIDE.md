# Fishing Net Shop - Setup Guide

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (local or Atlas) - [Download](https://www.mongodb.com/try/download/community) or [Atlas](https://www.mongodb.com/cloud/atlas)
- **npm** or **yarn** package manager

## Quick Start

### 1. Install Dependencies

```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit the `.env` file with your configuration:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/fishing-net-shop
JWT_SECRET=your_super_secret_jwt_key_here_change_this
JWT_EXPIRE=7d

# Email Configuration (Optional - for notifications)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

# Frontend URL
CLIENT_URL=http://localhost:5173
```

**Important:** Change the `JWT_SECRET` to a strong, random string!

### 3. Set Up MongoDB

#### Option A: Local MongoDB
1. Install MongoDB Community Edition
2. Start MongoDB service:
   ```bash
   # Windows
   net start MongoDB
   
   # macOS
   brew services start mongodb-community
   
   # Linux
   sudo systemctl start mongod
   ```

#### Option B: MongoDB Atlas (Cloud)
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get your connection string and update `MONGODB_URI` in `.env`

### 4. Seed the Database

Populate the database with sample data:

```bash
node server/seed.js
```

This will create:
- Admin user: `admin@fishingshop.com` / `admin123`
- Customer user: `john@example.com` / `password123`
- 12 sample products

### 5. Start the Application

#### Development Mode (Recommended)

Run both backend and frontend concurrently:

```bash
npm run dev
```

This will start:
- Backend API: `http://localhost:5000`
- Frontend: `http://localhost:5173`

#### Production Mode

```bash
# Build frontend
cd client
npm run build
cd ..

# Start backend
npm start
```

## Access the Application

- **Customer Portal**: http://localhost:5173
- **Admin Panel**: http://localhost:5173/admin
- **API Endpoints**: http://localhost:5000/api

## Default Login Credentials

### Admin Account
- Email: `admin@fishingshop.com`
- Password: `admin123`

### Customer Account
- Email: `john@example.com`
- Password: `password123`

## Features Overview

### Customer Features
✅ Browse products with real-time stock information
✅ Search and filter products by category
✅ Add items to cart
✅ Place orders with delivery/pickup options
✅ Track order status
✅ Submit stock requests for unavailable items
✅ View order history

### Admin Features
✅ Dashboard with analytics
✅ Product management (CRUD operations)
✅ Order management and status updates
✅ Stock request handling
✅ User management
✅ Real-time inventory tracking

## Project Structure

```
fish/
├── server/                 # Backend (Node.js + Express)
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API routes
│   ├── middleware/        # Auth & validation
│   ├── seed.js            # Database seeder
│   └── index.js           # Server entry point
├── client/                # Frontend (React + Vite)
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── store/         # State management (Zustand)
│   │   ├── utils/         # Helper functions & API
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # Entry point
│   └── public/            # Static assets
├── .env                   # Environment variables
├── package.json           # Backend dependencies
└── README.md             # Documentation
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get orders
- `GET /api/orders/:id` - Get single order
- `PUT /api/orders/:id` - Update order status (admin)
- `DELETE /api/orders/:id` - Cancel order

### Stock Requests
- `POST /api/stock-requests` - Create stock request
- `GET /api/stock-requests` - Get stock requests
- `PUT /api/stock-requests/:id` - Update request (admin)

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics (admin)

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check connection string in `.env`
- Verify network access (for Atlas)

### Port Already in Use
```bash
# Change PORT in .env file
PORT=5001
```

### Module Not Found Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules client/node_modules
npm install
cd client && npm install
```

### Build Errors
```bash
# Clear cache and rebuild
cd client
rm -rf node_modules dist
npm install
npm run build
```

## Deployment

### Backend (Heroku, Railway, Render)
1. Set environment variables
2. Deploy root directory
3. Ensure MongoDB connection is configured

### Frontend (Vercel, Netlify)
1. Build: `cd client && npm run build`
2. Deploy `client/dist` folder
3. Set API URL environment variable

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review the README.md
3. Check MongoDB connection
4. Verify all dependencies are installed

## Next Steps

1. **Customize**: Update branding, colors, and content
2. **Add Payment**: Integrate Stripe or other payment gateway
3. **Email Notifications**: Configure email service
4. **Deploy**: Deploy to production servers
5. **Monitor**: Set up logging and monitoring

## Security Notes

⚠️ **Important Security Reminders:**
- Change default JWT_SECRET in production
- Use strong passwords for admin accounts
- Enable HTTPS in production
- Keep dependencies updated
- Use environment variables for sensitive data
- Implement rate limiting for API endpoints

## License

ISC
