# 🎣 Fishing Net Shop - Full Stack E-Commerce Platform

A comprehensive, production-ready web and mobile application for managing a fishing net shop with real-time inventory, online ordering, customer engagement, and powerful admin tools.

![Status](https://img.shields.io/badge/status-production--ready-success)
![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-ISC-green)

## Features

### Customer Features
- 🎣 Browse fishing nets and accessories with detailed information
- 📦 Real-time stock availability
- 🛒 Online booking and ordering system
- 💳 Secure payment integration
- 📝 Stock request form for out-of-stock items
- 👤 User account with order history
- 🔔 Notifications for bookings and stock updates

### Admin Features
- 📊 Comprehensive dashboard with analytics
- 📦 Inventory management (add, edit, delete products)
- 📋 View and manage bookings
- 📨 Handle stock requests
- 📈 Sales and stock reports
- 👥 User management

## Tech Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose
- **JWT** for authentication
- **Nodemailer** for email notifications
- **Stripe** for payment processing

### Frontend
- **React 18** with Vite
- **React Router** for navigation
- **TailwindCSS** for styling
- **Lucide React** for icons
- **Axios** for API calls
- **Zustand** for state management
- **React Hot Toast** for notifications

## Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Setup Instructions

1. **Clone and navigate to the project**
   ```bash
   cd fish
   ```

2. **Install backend dependencies**
   ```bash
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd client
   npm install
   cd ..
   ```

4. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and add your configuration:
   - MongoDB connection string
   - JWT secret key
   - Email credentials (for notifications)
   - Stripe keys (for payments)

5. **Start the development servers**
   ```bash
   npm run dev
   ```
   This will start:
   - Backend server on `http://localhost:5000`
   - Frontend dev server on `http://localhost:5173`

## Project Structure

```
fish/
├── server/
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── middleware/      # Auth & validation
│   ├── controllers/     # Business logic
│   ├── utils/           # Helper functions
│   └── index.js         # Server entry point
├── client/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── store/       # State management
│   │   ├── utils/       # Helper functions
│   │   ├── App.jsx      # Main app component
│   │   └── main.jsx     # Entry point
│   ├── public/          # Static assets
│   └── index.html       # HTML template
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get single order
- `PUT /api/orders/:id` - Update order status (admin)

### Stock Requests
- `POST /api/stock-requests` - Create stock request
- `GET /api/stock-requests` - Get all requests (admin)
- `PUT /api/stock-requests/:id` - Update request status (admin)

## Default Admin Account

After seeding the database, use these credentials:
- **Email**: admin@fishingshop.com
- **Password**: admin123

## Deployment

### Backend Deployment (e.g., Heroku, Railway)
1. Set environment variables
2. Deploy the root directory
3. Ensure MongoDB connection is configured

### Frontend Deployment (e.g., Vercel, Netlify)
1. Build the client: `cd client && npm run build`
2. Deploy the `client/dist` folder
3. Set the API URL environment variable

## Mobile Responsiveness

The application is fully responsive and optimized for:
- 📱 Mobile devices (320px and up)
- 📱 Tablets (768px and up)
- 💻 Desktop (1024px and up)

## Support

For issues or questions, please create an issue in the repository.

## License

ISC
