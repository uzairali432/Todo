# Quick Setup Guide

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Set Up MongoDB

### Option A: Local MongoDB
1. Install MongoDB from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Start MongoDB service
3. MongoDB will run on `mongodb://localhost:27017`

### Option B: MongoDB Atlas (Cloud - Recommended for beginners)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster (free tier available)
4. Create a database user
5. Whitelist your IP address (or use 0.0.0.0/0 for development)
6. Get your connection string

## Step 3: Configure Environment Variables

### Backend Configuration

Create `server/.env`:
```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/todo-app
JWT_SECRET=your-super-secret-key-change-this-in-production
```

For MongoDB Atlas, use:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/todo-app
```

### Frontend Configuration

Create `.env` in the root directory:
```env
VITE_API_URL=http://localhost:3000/api
```

## Step 4: Run the Application

### Development Mode (Recommended)

Run both frontend and backend:
```bash
npm run dev:all
```

Or run separately:

**Terminal 1 - Backend:**
```bash
npm run dev:server
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

### Production Mode

Build frontend:
```bash
npm run build
```

Run backend:
```bash
npm run server
```

## Step 5: Test the Application

1. Open your browser to `http://localhost:5173` (or the port shown in terminal)
2. Click "Sign Up" to create a new account
3. Fill in the registration form
4. You'll be automatically logged in and redirected to the dashboard

## Troubleshooting

### MongoDB Connection Issues
- **Local MongoDB**: Make sure MongoDB service is running
- **MongoDB Atlas**: 
  - Check your connection string
  - Verify your IP is whitelisted
  - Check username and password are correct

### Port Already in Use
- Change `PORT` in `server/.env`
- Update `VITE_API_URL` in root `.env` to match

### CORS Errors
- Backend is configured to allow all origins in development
- For production, update CORS settings in `server/index.js`

### Module Not Found Errors
- Run `npm install` again
- Delete `node_modules` and `package-lock.json`, then run `npm install`

## Next Steps

- Customize the User model in `server/models/User.js`
- Add more fields to registration form in `src/components/AuthPage.jsx`
- Add protected routes using the auth middleware in `server/middleware/auth.js`
- Customize the dashboard in `src/components/Dashboard.jsx`

