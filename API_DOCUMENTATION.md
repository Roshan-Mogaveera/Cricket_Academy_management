# API Documentation - Cricket Academy Management System

## Base URL
```
http://localhost:5000/api
```

## Authentication
All endpoints (except /auth/login and /auth/register) require JWT token in header:
```
Authorization: Bearer <token>
```

---

## 🔐 Authentication Endpoints

### Register User
**POST** `/auth/register`
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@academy.com",
  "password": "Password@123",
  "phone": "9876543210",
  "role": "student",
  "dateOfBirth": "2005-01-15",
  "studentClass": "10"
}
```
**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "userId": 1,
    "email": "john@academy.com",
    "role": "student",
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

### Login User
**POST** `/auth/login`
```json
{
  "email": "john@academy.com",
  "password": "Password@123"
}
```
**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "userId": 1,
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@academy.com",
    "role": "student",
    "phone": "9876543210",
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

### Verify Token
**GET** `/auth/verify`
**Headers:** `Authorization: Bearer <token>`
**Response (200):**
```json
{
  "success": true,
  "user": {
    "userId": 1,
    "role": "student",
    "email": "john@academy.com"
  }
}
```

---

## 👨‍🎓 Student Management Endpoints

### Get All Students
**GET** `/students`
**Required Role:** admin, coach
**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": 4,
      "firstName": "Arjun",
      "lastName": "Singh",
      "email": "arjun@academy.com",
      "phone": "9876543210",
      "role": "student",
      "dateOfBirth": "2005-01-15",
      "studentClass": "10",
      "batchId": 1
    }
  ]
}
```

### Get Student by ID
**GET** `/students/:id`
**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": 4,
    "firstName": "Arjun",
    "lastName": "Singh",
    "email": "arjun@academy.com",
    "phone": "9876543210",
    "role": "student",
    "dateOfBirth": "2005-01-15",
    "studentClass": "10"
  }
}
```

### Create Student
**POST** `/students`
**Required Role:** admin
```json
{
  "firstName": "Arjun",
  "lastName": "Singh",
  "email": "arjun@academy.com",
  "phone": "9876543210",
  "dateOfBirth": "2005-01-15",
  "studentClass": "10",
  "password": "Student@123"
}
```
**Response (201):**
```json
{
  "success": true,
  "message": "Student created successfully",
  "data": { ... }
}
```

### Update Student
**PUT** `/students/:id`
**Required Role:** admin
```json
{
  "firstName": "Arjun",
  "lastName": "Singh",
  "phone": "9876543210",
  "dateOfBirth": "2005-01-15",
  "studentClass": "11"
}
```

### Delete Student
**DELETE** `/students/:id`
**Required Role:** admin
**Response (200):**
```json
{
  "success": true,
  "message": "Student deleted successfully"
}
```

### Assign Student to Batch
**POST** `/students/assign-batch`
**Required Role:** admin
```json
{
  "studentId": 4,
  "batchId": 1
}
```
**Response (201):**
```json
{
  "success": true,
  "message": "Student assigned to batch successfully",
  "data": {
    "studentId": 4,
    "batchId": 1
  }
}
```

---

## 👨‍🏫 Coach Management Endpoints

### Get All Coaches
**GET** `/coaches`
**Required Role:** admin
**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": 2,
      "firstName": "Rahul",
      "lastName": "Sharma",
      "email": "coach@academy.com",
      "phone": "9876543211",
      "role": "coach",
      "specialization": "Batting",
      "experience": 15
    }
  ]
}
```

### Create Coach
**POST** `/coaches`
**Required Role:** admin
```json
{
  "firstName": "Rahul",
  "lastName": "Sharma",
  "email": "coach@academy.com",
  "phone": "9876543211",
  "specialization": "Batting",
  "experience": 15,
  "password": "Coach@123"
}
```

### Update Coach
**PUT** `/coaches/:id`
**Required Role:** admin
```json
{
  "firstName": "Rahul",
  "lastName": "Sharma",
  "phone": "9876543211",
  "specialization": "Batting",
  "experience": 16
}
```

### Delete Coach
**DELETE** `/coaches/:id`
**Required Role:** admin

### Assign Coach to Batch
**POST** `/coaches/assign-batch`
**Required Role:** admin
```json
{
  "coachId": 2,
  "batchId": 1
}
```

---

## 📚 Batch Management Endpoints

### Get All Batches
**GET** `/batches`
**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "batchName": "Beginner Batch A",
      "level": "beginner",
      "startTime": "09:00:00",
      "endTime": "10:30:00",
      "daysOfWeek": "Monday,Wednesday,Friday",
      "maxStudents": 25,
      "studentCount": 2,
      "coachCount": 1
    }
  ]
}
```

### Get Batch by ID
**GET** `/batches/:id`
**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "batchName": "Beginner Batch A",
    "level": "beginner",
    "startTime": "09:00:00",
    "endTime": "10:30:00",
    "daysOfWeek": "Monday,Wednesday,Friday",
    "maxStudents": 25,
    "studentCount": 2,
    "coachCount": 1,
    "students": [...],
    "coaches": [...]
  }
}
```

### Create Batch
**POST** `/batches`
**Required Role:** admin
```json
{
  "batchName": "Advanced Batch C",
  "level": "advanced",
  "startTime": "16:00:00",
  "endTime": "17:30:00",
  "daysOfWeek": ["Monday", "Wednesday", "Friday", "Saturday"],
  "maxStudents": 15
}
```

### Update Batch
**PUT** `/batches/:id`
**Required Role:** admin
```json
{
  "batchName": "Advanced Batch C",
  "level": "advanced",
  "startTime": "16:00:00",
  "endTime": "17:30:00",
  "daysOfWeek": ["Monday", "Wednesday", "Friday"],
  "maxStudents": 20
}
```

### Delete Batch
**DELETE** `/batches/:id`
**Required Role:** admin

---

## ✅ Attendance Management Endpoints

### Mark Attendance
**POST** `/attendance/mark`
**Required Role:** coach
```json
{
  "batchId": 1,
  "date": "2024-01-15",
  "attendanceData": [
    {
      "studentId": 4,
      "status": "present"
    },
    {
      "studentId": 5,
      "status": "absent"
    }
  ]
}
```

### Get Attendance Records
**GET** `/attendance?studentId=4&batchId=1&startDate=2024-01-01&endDate=2024-01-31`
**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "studentId": 4,
      "batchId": 1,
      "coachId": 2,
      "attendanceDate": "2024-01-10",
      "status": "present"
    }
  ]
}
```

### Get Attendance Percentage
**GET** `/attendance/percentage?studentId=4&batchId=1`
**Response (200):**
```json
{
  "success": true,
  "data": {
    "studentId": 4,
    "batchId": 1,
    "totalClasses": 10,
    "presentDays": 8,
    "attendancePercentage": 80.00
  }
}
```

### Get Monthly Report
**GET** `/attendance/report/monthly?batchId=1&month=1&year=2024`
**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "studentId": 4,
      "firstName": "Arjun",
      "lastName": "Singh",
      "totalClasses": 10,
      "presentDays": 8,
      "attendancePercentage": 80.00
    }
  ]
}
```

---

## 📊 Performance Management Endpoints

### Add Performance Record
**POST** `/performance`
**Required Role:** coach, admin
```json
{
  "studentId": 4,
  "batchId": 1,
  "runs": 250,
  "wickets": 5,
  "fitnessScore": 8.5,
  "matchesPlayed": 3,
  "notes": "Good batting form"
}
```

### Get Performance Records
**GET** `/performance?studentId=4&batchId=1`
**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "studentId": 4,
      "batchId": 1,
      "runs": 250,
      "wickets": 5,
      "fitnessScore": 8.5,
      "matchesPlayed": 3,
      "notes": "Good batting form",
      "recordedAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

### Get Player Rankings
**GET** `/performance/rankings?batchId=1`
**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "studentId": 4,
      "firstName": "Arjun",
      "lastName": "Singh",
      "totalRuns": 500,
      "totalWickets": 12,
      "avgFitnessScore": 8.2,
      "totalMatches": 5,
      "playerRank": 1
    }
  ]
}
```

### Update Performance
**PUT** `/performance/:id`
**Required Role:** coach, admin
```json
{
  "runs": 280,
  "wickets": 6,
  "fitnessScore": 8.7,
  "matchesPlayed": 4,
  "notes": "Excellent form"
}
```

---

## 📈 Dashboard Endpoints

### Admin Dashboard
**GET** `/dashboard/admin`
**Required Role:** admin
**Response (200):**
```json
{
  "success": true,
  "data": {
    "totalStudents": 15,
    "totalCoaches": 3,
    "totalBatches": 4,
    "totalAttendance": 120,
    "presentCount": 95
  }
}
```

### Coach Dashboard
**GET** `/dashboard/coach`
**Required Role:** coach
**Response (200):**
```json
{
  "success": true,
  "data": {
    "assignedBatches": [...],
    "totalStudents": 30,
    "totalBatches": 2
  }
}
```

### Student Dashboard
**GET** `/dashboard/student`
**Required Role:** student
**Response (200):**
```json
{
  "success": true,
  "data": {
    "assignedBatches": [...],
    "performance": [...],
    "attendance": {
      "totalClasses": 20,
      "presentDays": 18
    }
  }
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "All fields are required"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Insufficient permissions"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Student not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Internal server error"
}
```

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Auth required |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource not found |
| 500 | Server Error - Internal error |

---

**Note:** All dates should be in format: `YYYY-MM-DD`
All times should be in format: `HH:MM:SS`
