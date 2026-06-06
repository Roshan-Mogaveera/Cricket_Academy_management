# Cricket Academy Management System - Quick Start Guide

## 🚀 5-Minute Quick Start

### Prerequisites Check
- [ ] Node.js v16+ installed: `node --version`
- [ ] npm installed: `npm --version`
- [ ] MySQL server running: `mysql --version`

---

## Backend Setup (Terminal 1)

```bash
# 1. Navigate to server directory
cd server

# 2. Install dependencies
npm install

# 3. Configure database connection
# Copy .env.example to .env and update:
cp .env.example .env

# 4. Create .env with your MySQL credentials:
# PORT=5000
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=your_password
# DB_NAME=cricket_academy
# JWT_SECRET=your_secret_key

# 5. Create database and tables
# Open MySQL command line:
mysql -u root -p
# Then run:
# CREATE DATABASE cricket_academy;
# EXIT;

# 6. Import schema
mysql -u root -p cricket_academy < ../DATABASE_SCHEMA.sql

# 7. Start backend server
npm run dev
# Output: Cricket Academy Backend Server running on port 5000
```

---

## Frontend Setup (Terminal 2)

```bash
# 1. Navigate to client directory
cd client

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
# Output: http://localhost:3000
```

---

## 🔐 Test Login Credentials

### Admin Dashboard
```
Email: admin@academy.com
Password: (any password after schema setup)
```

### Coach Dashboard
```
Email: coach@academy.com
Password: (any password after schema setup)
```

### Student Dashboard
```
Email: student@academy.com
Password: (any password after schema setup)
```

**Note:** After running DATABASE_SCHEMA.sql, users are created. Use the email as password or change in database directly.

---

## 📋 Complete Setup Checklist

### Database Setup
- [ ] MySQL installed and running
- [ ] Database created: `cricket_academy`
- [ ] Schema imported: `DATABASE_SCHEMA.sql`
- [ ] Sample data inserted
- [ ] Tables verified: 7 tables + 3 views

### Backend Setup
- [ ] Dependencies installed: `npm install`
- [ ] .env file configured
- [ ] Database connection verified
- [ ] Server running on port 5000
- [ ] Health check: `GET http://localhost:5000/api/health`

### Frontend Setup
- [ ] Dependencies installed: `npm install`
- [ ] Vite dev server running on port 3000
- [ ] Can access: `http://localhost:3000`
- [ ] Login page displays

---

## 🎯 Key Features to Test

### 1. Authentication
1. Navigate to http://localhost:3000
2. Click "Get Started"
3. Login with credentials above
4. Verify dashboard loads

### 2. Admin Features
1. Access admin@academy.com dashboard
2. View stats: Students, Coaches, Batches, Attendance
3. Check quick actions menu
4. System status indicators

### 3. Coach Features
1. Login as coach@academy.com
2. View assigned batches
3. See student list for batch
4. Check attendance tracking

### 4. Student Features
1. Login as student@academy.com
2. View assigned batches
3. Check attendance percentage
4. View performance records

---

## 📊 Database Tables

```
✅ users - Admin, Coach, Student accounts
✅ batches - Cricket training batches
✅ student_batch - Student-Batch assignments
✅ coach_batch - Coach-Batch assignments
✅ attendance - Attendance records
✅ performance - Performance metrics
✅ matches - Match records
📊 Views: student_attendance_report, player_rankings, coach_assignments
```

---

## 🔧 Useful Commands

### Backend
```bash
# Development (with auto-reload)
npm run dev

# Production
npm start

# Install specific package
npm install package-name
```

### Frontend
```bash
# Development
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Install package
npm install package-name
```

### MySQL
```bash
# Connect to database
mysql -u root -p

# View databases
SHOW DATABASES;

# Use database
USE cricket_academy;

# View tables
SHOW TABLES;

# Describe table
DESCRIBE users;

# Sample query
SELECT * FROM users WHERE role = 'student';
```

---

## 🚨 Troubleshooting

### Problem: "Cannot connect to MySQL"
```bash
# Check if MySQL is running
# Windows: Services > MySQL
# Mac: brew services start mysql
# Linux: sudo systemctl start mysql

# Verify credentials in .env file
```

### Problem: "Port 5000 already in use"
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

### Problem: "Module not found"
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Problem: "Database tables not created"
```bash
# Verify import
mysql -u root -p cricket_academy < DATABASE_SCHEMA.sql

# Check tables
mysql -u root -p cricket_academy -e "SHOW TABLES;"
```

---

## 📁 Important Files

| File | Purpose |
|------|---------|
| `DATABASE_SCHEMA.sql` | Complete database schema |
| `server/.env` | Backend configuration |
| `server/server.js` | Main backend file |
| `client/src/App.jsx` | Main frontend component |
| `README.md` | Full documentation |

---

## 🌐 API Endpoints Reference

### Base URL: `http://localhost:5000/api`

**Auth**
- POST `/auth/login` - Login
- POST `/auth/register` - Register
- GET `/auth/verify` - Verify token

**Students**
- GET `/students` - List all
- POST `/students` - Create

**Coaches**
- GET `/coaches` - List all
- POST `/coaches` - Create

**Batches**
- GET `/batches` - List all
- POST `/batches` - Create

**Attendance**
- POST `/attendance/mark` - Mark attendance
- GET `/attendance` - Get records

**Performance**
- POST `/performance` - Add record
- GET `/performance/rankings` - Get rankings

**Dashboard**
- GET `/dashboard/admin` - Admin stats
- GET `/dashboard/coach` - Coach stats
- GET `/dashboard/student` - Student stats

---

## 💡 Development Tips

1. **Hot Reload**: Frontend auto-reloads on file changes
2. **Backend Logging**: Check server terminal for API calls
3. **Browser DevTools**: Press F12 for network/console debugging
4. **Database GUI**: Use MySQL Workbench for database management
5. **Postman**: Test API endpoints independently

---

## 📝 Next Steps After Setup

1. ✅ Create additional students
2. ✅ Create additional coaches
3. ✅ Create new batches
4. ✅ Assign students to batches
5. ✅ Assign coaches to batches
6. ✅ Mark attendance
7. ✅ Add performance records
8. ✅ View analytics and reports

---

## 🎨 UI Features

- ✨ Smooth animations with Framer Motion
- 🎯 Professional gradient design
- 📱 Fully responsive layout
- 🌙 Dark/Light theme ready
- ⚡ Fast Vite bundling
- 🎭 Modern card designs

---

## 📞 Support

Check these files for more info:
- `README.md` - Full documentation
- `DATABASE_SCHEMA.sql` - Database structure
- `server/` - API implementation
- `client/src/` - Frontend components

---

**Status: ✅ Ready to Start!**

```
Backend:  http://localhost:5000
Frontend: http://localhost:3000
Database: cricket_academy (MySQL)
```

Happy Coding! 🏏
