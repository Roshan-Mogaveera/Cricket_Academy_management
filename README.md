# Cricket Academy Management System - Complete Setup Guide

## Project Overview
This is a comprehensive full-stack web application for managing cricket academy operations including student enrollment, coach assignments, batch management, attendance tracking, and performance analytics.

## Technology Stack

### Frontend
- **React 18** with Vite
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **React Router DOM** for navigation
- **Axios** for API calls
- **Zustand** for state management

### Backend
- **Node.js** with Express.js
- **MySQL 8.0+** for database
- **JWT** for authentication
- **bcryptjs** for password encryption
- **CORS** for cross-origin requests

### Database
- **MySQL** with 7 main tables
- Proper foreign key relationships
- Indexed columns for optimized queries

## Project Structure

```
cricket-academy/
├── client/                          # Frontend (React + Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── AnimatedComponents.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── Common.jsx
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── CoachDashboard.jsx
│   │   │   └── StudentDashboard.jsx
│   │   ├── services/
│   │   │   ├── api.js              # Axios instance
│   │   │   └── index.js            # API service methods
│   │   ├── context/
│   │   │   └── authStore.js        # Zustand auth store
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── server/                          # Backend (Express.js)
│   ├── config/
│   │   └── database.js             # MySQL pool configuration
│   ├── middleware/
│   │   ├── auth.js                 # JWT authentication
│   │   └── errorHandler.js         # Global error handling
│   ├── controllers/
│   │   ├── authController.js       # Authentication logic
│   │   ├── studentController.js    # Student CRUD
│   │   ├── coachController.js      # Coach CRUD
│   │   ├── batchController.js      # Batch CRUD
│   │   ├── attendanceController.js # Attendance management
│   │   ├── performanceController.js# Performance tracking
│   │   └── dashboardController.js  # Dashboard analytics
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── studentRoutes.js
│   │   ├── coachRoutes.js
│   │   ├── batchRoutes.js
│   │   ├── attendanceRoutes.js
│   │   ├── performanceRoutes.js
│   │   └── dashboardRoutes.js
│   ├── utils/
│   │   └── validators.js           # Input validation
│   ├── database/
│   │   └── init.js                 # Database initialization
│   ├── server.js                   # Main server file
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
│
└── DATABASE_SCHEMA.sql             # Complete SQL schema

```

## Installation & Setup

### Prerequisites
- Node.js v16+ and npm
- MySQL 8.0+
- Git

### Step 1: Clone or Extract Project
```bash
cd cricket-academy
```

### Step 2: Backend Setup

1. **Navigate to server directory**
   ```bash
   cd server
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   cp .env.example .env
   ```

4. **Configure .env**
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=cricket_academy
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   JWT_EXPIRE=7d
   NODE_ENV=development
   ```

5. **Create MySQL Database**
   ```sql
   CREATE DATABASE cricket_academy;
   USE cricket_academy;
   -- Import DATABASE_SCHEMA.sql
   ```

   Or execute the schema file:
   ```bash
   mysql -u root -p cricket_academy < ../DATABASE_SCHEMA.sql
   ```

6. **Install MySQL (if not already installed)**
   
   For Windows:
   - Download from https://dev.mysql.com/downloads/mysql/
   - Or use: `choco install mysql`
   
   For Mac:
   - `brew install mysql`
   
   For Linux:
   - `sudo apt-get install mysql-server`

7. **Start MySQL Server**
   ```bash
   # Windows
   mysql.server start
   
   # Mac
   brew services start mysql
   
   # Linux
   sudo systemctl start mysql
   ```

8. **Start Backend Server**
   ```bash
   npm run dev
   # Server will run on http://localhost:5000
   ```

### Step 3: Frontend Setup

1. **Navigate to client directory (in new terminal)**
   ```bash
   cd client
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file (optional)**
   ```bash
   VITE_API_URL=http://localhost:5000/api
   ```

4. **Start Development Server**
   ```bash
   npm run dev
   # Frontend will run on http://localhost:3000
   ```

## Database Setup Instructions

### Using MySQL Command Line:

```bash
# Login to MySQL
mysql -u root -p

# Create database
CREATE DATABASE cricket_academy;

# Use the database
USE cricket_academy;

# Copy and paste all SQL from DATABASE_SCHEMA.sql
```

### Or Import via File:
```bash
mysql -u root -p cricket_academy < DATABASE_SCHEMA.sql
```

## Default Demo Credentials

```
Admin User:
Email: admin@academy.com
Password: (bcrypt hashed)
Role: admin

Coach User:
Email: coach@academy.com
Password: (bcrypt hashed)
Role: coach

Student User:
Email: student@academy.com
Password: (bcrypt hashed)
Role: student
```

**Note:** Update the .env file with your actual MySQL password for the default accounts to work.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/verify` - Verify token

### Students
- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get student by ID
- `POST /api/students` - Create student
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student
- `POST /api/students/assign-batch` - Assign student to batch

### Coaches
- `GET /api/coaches` - Get all coaches
- `GET /api/coaches/:id` - Get coach by ID
- `POST /api/coaches` - Create coach
- `PUT /api/coaches/:id` - Update coach
- `DELETE /api/coaches/:id` - Delete coach
- `POST /api/coaches/assign-batch` - Assign coach to batch

### Batches
- `GET /api/batches` - Get all batches
- `GET /api/batches/:id` - Get batch details
- `POST /api/batches` - Create batch
- `PUT /api/batches/:id` - Update batch
- `DELETE /api/batches/:id` - Delete batch

### Attendance
- `POST /api/attendance/mark` - Mark attendance
- `GET /api/attendance` - Get attendance records
- `GET /api/attendance/percentage` - Get attendance percentage
- `GET /api/attendance/report/monthly` - Get monthly report

### Performance
- `POST /api/performance` - Add performance record
- `GET /api/performance` - Get performance records
- `GET /api/performance/rankings` - Get player rankings
- `PUT /api/performance/:id` - Update performance

### Dashboard
- `GET /api/dashboard/admin` - Admin dashboard data
- `GET /api/dashboard/coach` - Coach dashboard data
- `GET /api/dashboard/student` - Student dashboard data

## Features Implemented

### ✅ Authentication & Authorization
- JWT-based authentication
- Role-based access control
- Secure password hashing with bcrypt
- Protected routes

### ✅ Student Management
- Add, update, delete students
- Assign students to batches
- View student details
- Student profile management

### ✅ Coach Management
- Add, update, delete coaches
- Assign coaches to batches
- Manage coach specializations
- Track coaching experience

### ✅ Batch Management
- Create and manage batches
- Assign students and coaches
- Set batch timing
- Batch level management

### ✅ Attendance Management
- Mark attendance
- Track attendance percentage
- Monthly attendance reports
- Attendance history

### ✅ Performance Management
- Record player statistics
- Track runs, wickets, fitness
- Player rankings
- Performance reports

### ✅ Dashboard Analytics
- Admin overview dashboard
- Coach dashboard with assignments
- Student progress dashboard
- Real-time statistics

### ✅ UI/UX Features
- Modern gradient design
- Smooth animations with Framer Motion
- Responsive layouts
- Dark/Light theme ready
- Loading states
- Toast notifications
- Form validation
- Error handling

## Development & Build

### Frontend Build
```bash
cd client
npm run build
# Output: dist/ folder
```

### Frontend Preview
```bash
npm run preview
```

### Backend Production
Set `NODE_ENV=production` in .env

## Troubleshooting

### MySQL Connection Error
- Check MySQL is running: `mysql --version`
- Verify credentials in .env file
- Check if port 3306 is available

### Port Already in Use
```bash
# Windows - Kill process on port
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

### CORS Issues
- Ensure backend CORS is configured
- Check API URL in frontend .env

### Package Installation Issues
```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Best Practices Implemented

✅ Clean Code Architecture
✅ Modular Component Structure
✅ Proper Error Handling
✅ Input Validation
✅ Database Indexing
✅ Foreign Key Constraints
✅ Password Encryption
✅ JWT Token Management
✅ CORS Configuration
✅ Environment Variables
✅ RESTful API Design
✅ Responsive Design
✅ Accessibility Considerations

## Future Enhancements

- Add email notifications
- Implement payment integration
- Add photo upload for students/coaches
- Create mobile app
- Add real-time notifications
- Implement advanced analytics
- Add batch scheduling conflicts detection
- Implement backup/restore functionality
- Add audit logging
- Create admin reporting dashboard

## Support & Documentation

For additional help:
- Check DATABASE_SCHEMA.sql for database structure
- Review API endpoints in routes/ folder
- Check component structure in client/src/
- Review middleware in server/middleware/

## License
This project is for educational purposes.

## Contact
For questions or support, refer to project documentation and inline comments.

---

**Happy Coding! 🏏**
