# NexusApp - Full Stack Internship Project

A production-ready full-stack web application built for a Full Stack Developer Internship assignment. Features complete user authentication, a modern dashboard with a dark/light mode toggle, and an AI suggestions microservice.

## Tech Stack Used

- **Frontend**: HTML5, CSS3, Vanilla JavaScript, FontAwesome
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **AI Microservice**: Python, Flask
- **Authentication**: JWT (JSON Web Tokens), bcryptjs

## Features

- Secure User Authentication (Signup, Login, Logout)
- JWT-based protected routes
- Password hashing with bcrypt
- Modern, responsive frontend with dark/light mode
- AI suggestions microservice
- Toast notifications for user feedback
- Environment variables for security

## Setup Instructions

### 1. Clone the repository
```bash
git clone <repository-url>
cd NexusApp
```

### 2. Install dependencies
```bash
npm run install:all
```
*(Make sure Python and pip are installed for the AI service)*

### 3. Environment Variables
Create a `.env` file inside the `backend/` directory:
```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/nexusapp
JWT_SECRET=your_super_secret_jwt_key
```

### 4. Run the application
To start the Node.js backend:
```bash
npm run dev
```

To start the Python AI Service:
```bash
npm run start:ai
```

### 5. Open Frontend
Open `frontend/index.html` in your browser (or serve it with Live Server).

## API Documentation

### Auth Routes
- `POST /api/auth/signup` - Register a new user
  - Body: `{ "name": "John", "email": "john@example.com", "password": "password123" }`
- `POST /api/auth/login` - Authenticate user & get token
  - Body: `{ "email": "john@example.com", "password": "password123" }`
- `GET /api/auth/verify` - Verify token (Private)

### Dashboard Routes
- `GET /api/dashboard` - Get dashboard data (Private, requires Bearer token)
- `POST /api/dashboard/update` - Update profile data (Private)

### AI Service Routes
- `POST /api/ai/suggestions` - Get AI insights based on activity

## Deployment Guide (Render + MongoDB Atlas)

### MongoDB Atlas Setup
1. Create an account on MongoDB Atlas.
2. Build a Database (Free cluster).
3. Under Database Access, create a new user.
4. Under Network Access, allow access from anywhere (`0.0.0.0/0`).
5. Click Connect -> Connect your application -> copy the Connection String. Replace `<password>` with your user's password.

### Backend Deployment (Render)
1. Push your code to GitHub.
2. Create a new account on Render.
3. Click "New" -> "Web Service".
4. Connect your GitHub repository.
5. Set the Root Directory to `backend`.
6. Build Command: `npm install`
7. Start Command: `npm start`
8. Under Advanced, add Environment Variables:
   - `MONGO_URI` (your MongoDB connection string)
   - `JWT_SECRET` (your custom secret key)
9. Click "Create Web Service".

### Frontend Deployment (Vercel / Netlify / Render)
1. Since the frontend is static HTML/CSS/JS, you can easily deploy it on Netlify or Vercel.
2. Ensure you update `API_URL` in `frontend/script.js` to point to your deployed backend URL.
3. Push changes to GitHub and connect the repository to your chosen platform.

## Screenshots

![NexusApp Dashboard Placeholder](https://via.placeholder.com/800x400?text=NexusApp+Dashboard)
