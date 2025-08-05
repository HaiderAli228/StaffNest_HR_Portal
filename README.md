# StaffNest HR Portal

A comprehensive HR management system built with React frontend and Node.js backend.

## Features

- Employee authentication and authorization
- Admin dashboard with employee management
- Modern UI with Tailwind CSS
- Secure JWT-based authentication
- MongoDB database integration

## Project Structure

```
StaffNest_HR_Portal/
├── frontend/          # React frontend application
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   └── AdminDashboard.jsx
│   │   └── App.jsx
│   └── package.json
└── server/            # Node.js backend application
    ├── controllers/
    ├── models/
    ├── routes/
    ├── db/
    └── package.json
```

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the server directory with the following variables:
   ```
   PORT=3000
   MONGODB_URL=mongodb://localhost:27017/staffnest_hr
   JWT_KEY=your_jwt_secret_key_here_make_it_long_and_secure
   ```

4. Start the server:
   ```bash
   npm run dev
   ```

The server will run on `http://localhost:3000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will run on `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login

## Database Schema

### User Model
```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  role: String (enum: ["admin", "employee"], required),
  profileImage: String (optional),
  createAt: Date (default: Date.now),
  updatedAt: Date (default: Date.now)
}
```

## Technologies Used

### Frontend
- React 19
- React Router DOM
- Axios for API calls
- Tailwind CSS for styling
- Vite for build tooling

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcrypt for password hashing
- CORS for cross-origin requests

## Features Implemented

1. **Authentication System**
   - Login with email and password
   - JWT token-based authentication
   - Protected routes
   - Automatic token storage and retrieval

2. **Admin Dashboard**
   - Modern, responsive design
   - Dashboard cards with statistics
   - Quick action buttons
   - Logout functionality

3. **Error Handling**
   - Proper error messages for login failures
   - Loading states during API calls
   - Form validation

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- CORS configuration
- Environment variable management
- Input validation

## Development Notes

- The application uses controlled components for form handling
- Authentication state is managed using React hooks
- Local storage is used for token persistence
- The backend includes proper error handling and validation

## Troubleshooting

1. **MongoDB Connection Issues**
   - Ensure MongoDB is running locally or update the MONGODB_URL in .env
   - Check if the database name is correct

2. **Port Conflicts**
   - Change the PORT in the .env file if 3000 is already in use
   - Update the frontend API calls accordingly

3. **CORS Issues**
   - The backend is configured with CORS to allow frontend requests
   - Ensure both frontend and backend are running

## Future Enhancements

- User registration
- Password reset functionality
- Employee profile management
- Department management
- Leave request system
- Reports and analytics
- File upload for profile images 