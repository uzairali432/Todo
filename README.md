# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## Full-Stack Authentication Setup

This project includes a complete login/register system with:
- **Frontend**: React + Vite with modern UI
- **Backend**: Express.js server with MongoDB
- **Authentication**: JWT token-based auth with password hashing

### Features

- ✅ Login and Registration forms
- ✅ Form validation
- ✅ Express.js backend API
- ✅ MongoDB database integration
- ✅ Password hashing with bcrypt
- ✅ JWT token-based authentication
- ✅ Protected routes
- ✅ User state management with React Context
- ✅ Modern, responsive UI

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up MongoDB**:
   
   **Option A: Local MongoDB**
   - Install MongoDB locally
   - Make sure MongoDB is running on `localhost:27017`
   
   **Option B: MongoDB Atlas (Cloud)**
   - Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Create a cluster and get your connection string

3. **Configure environment variables**:
   
   Create a `.env` file in the `server` directory:
   ```env
   PORT=3000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/todo-app
   JWT_SECRET=your-secret-key-change-in-production
   ```
   
   For MongoDB Atlas, use:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/todo-app
   ```

   Create a `.env` file in the root directory for frontend:
   ```env
   VITE_API_URL=http://localhost:3000/api
   ```

### Running the Application

**Option 1: Run frontend and backend separately**

Terminal 1 - Backend:
```bash
npm run dev:server
```

Terminal 2 - Frontend:
```bash
npm run dev
```

**Option 2: Run both together** (requires `concurrently`):
```bash
npm run dev:all
```

The frontend will be available at `http://localhost:5173` (or the port Vite assigns)
The backend API will be available at `http://localhost:3000`

### Backend API Endpoints

#### Register
- **POST** `/api/auth/register`
- **Body**: `{ "name": "John Doe", "email": "user@example.com", "password": "password123" }`
- **Response**: `{ "token": "...", "user": {...} }`

#### Login
- **POST** `/api/auth/login`
- **Body**: `{ "email": "user@example.com", "password": "password123" }`
- **Response**: `{ "token": "...", "user": {...} }`

#### Verify Token
- **GET** `/api/auth/verify`
- **Headers**: `Authorization: Bearer <token>`
- **Response**: `{ "user": {...} }`

#### Health Check
- **GET** `/api/health`
- **Response**: `{ "status": "OK", "message": "Server is running" }`

### Project Structure

```
.
├── server/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── middleware/
│   │   └── auth.js            # Authentication middleware
│   ├── models/
│   │   └── User.js            # User Mongoose model
│   ├── routes/
│   │   └── authRoutes.js      # Authentication routes
│   └── index.js               # Express server entry point
├── src/
│   ├── components/
│   │   ├── AuthPage.jsx       # Login/Register form
│   │   ├── AuthPage.css
│   │   ├── Dashboard.jsx      # Protected dashboard
│   │   └── Dashboard.css
│   ├── context/
│   │   └── AuthContext.jsx    # Auth context provider
│   ├── services/
│   │   └── authService.js     # API service
│   ├── App.jsx
│   └── main.jsx
└── package.json
```

### Security Notes

- **Change JWT_SECRET**: Use a strong, random secret in production
- **Use HTTPS**: Always use HTTPS in production
- **Environment Variables**: Never commit `.env` files to version control
- **Password Requirements**: Consider adding stronger password validation
- **Rate Limiting**: Consider adding rate limiting for login/register endpoints

### Troubleshooting

**MongoDB Connection Error**:
- Ensure MongoDB is running (local) or connection string is correct (Atlas)
- Check firewall settings if using MongoDB Atlas

**Port Already in Use**:
- Change `PORT` in server `.env` file
- Update `VITE_API_URL` in root `.env` to match

**CORS Errors**:
- Backend CORS is configured to allow all origins in development
- For production, update CORS settings in `server/index.js`

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
