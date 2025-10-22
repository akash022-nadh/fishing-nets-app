# 🚀 Quick Start Guide

Get your Fishing Net Shop up and running in 5 minutes!

## Step 1: Install Dependencies

```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

## Step 2: Setup Environment

```bash
# Copy environment file
copy .env.example .env
```

**Edit `.env` and set:**
- `MONGODB_URI` - Your MongoDB connection string
- `JWT_SECRET` - A random secret key (change this!)

## Step 3: Start MongoDB

**Windows:**
```bash
net start MongoDB
```

**macOS:**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
```

**Or use MongoDB Atlas (cloud) - free tier available!**

## Step 4: Seed Database

```bash
node server/seed.js
```

## Step 5: Run the App

```bash
npm run dev
```

## 🎉 Done!

Open your browser:
- **App**: http://localhost:5173
- **Admin**: http://localhost:5173/admin

### Login Credentials:

**Admin:**
- Email: `admin@fishingshop.com`
- Password: `admin123`

**Customer:**
- Email: `john@example.com`
- Password: `password123`

---

## Need Help?

See `SETUP_GUIDE.md` for detailed instructions and troubleshooting.

## What's Included?

✅ 12 Sample Products
✅ Admin & Customer Accounts
✅ Full E-commerce Features
✅ Stock Management
✅ Order Tracking
✅ Stock Request System
✅ Admin Dashboard

Happy Selling! 🎣
