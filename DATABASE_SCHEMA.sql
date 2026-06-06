-- Cricket Academy Management System Database Schema
-- Create Database
CREATE DATABASE IF NOT EXISTS cricket_academy;
USE cricket_academy;

-- Users Table (Admin, Coach, Student)
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    firstName VARCHAR(100) NOT NULL,
    lastName VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    passwordHash VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    role ENUM('admin', 'coach', 'student') NOT NULL,
    dateOfBirth DATE,
    studentClass VARCHAR(50),
    specialization VARCHAR(100),
    experience INT DEFAULT 0,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_role (role),
    INDEX idx_createdAt (createdAt)
);

-- Batches Table
CREATE TABLE batches (
    id INT AUTO_INCREMENT PRIMARY KEY,
    batchName VARCHAR(100) NOT NULL,
    level ENUM('beginner', 'intermediate', 'advanced') NOT NULL,
    startTime TIME NOT NULL,
    endTime TIME NOT NULL,
    daysOfWeek VARCHAR(100),
    maxStudents INT DEFAULT 30,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_level (level)
);

-- Student-Batch Junction Table
CREATE TABLE student_batch (
    id INT AUTO_INCREMENT PRIMARY KEY,
    studentId INT NOT NULL,
    batchId INT NOT NULL,
    assignedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (studentId) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (batchId) REFERENCES batches(id) ON DELETE CASCADE,
    UNIQUE KEY unique_student_batch (studentId, batchId),
    INDEX idx_studentId (studentId),
    INDEX idx_batchId (batchId)
);

-- Coach-Batch Junction Table
CREATE TABLE coach_batch (
    id INT AUTO_INCREMENT PRIMARY KEY,
    coachId INT NOT NULL,
    batchId INT NOT NULL,
    assignedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (coachId) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (batchId) REFERENCES batches(id) ON DELETE CASCADE,
    UNIQUE KEY unique_coach_batch (coachId, batchId),
    INDEX idx_coachId (coachId),
    INDEX idx_batchId (batchId)
);

-- Attendance Table
CREATE TABLE attendance (
    id INT AUTO_INCREMENT PRIMARY KEY,
    studentId INT NOT NULL,
    batchId INT NOT NULL,
    coachId INT,
    attendanceDate DATE NOT NULL,
    status ENUM('present', 'absent', 'leave') DEFAULT 'absent',
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (studentId) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (batchId) REFERENCES batches(id) ON DELETE CASCADE,
    FOREIGN KEY (coachId) REFERENCES users(id) ON DELETE SET NULL,
    UNIQUE KEY unique_attendance (studentId, batchId, attendanceDate),
    INDEX idx_attendanceDate (attendanceDate),
    INDEX idx_studentId (studentId),
    INDEX idx_batchId (batchId)
);

-- Performance Table
CREATE TABLE performance (
    id INT AUTO_INCREMENT PRIMARY KEY,
    studentId INT NOT NULL,
    batchId INT NOT NULL,
    runs INT DEFAULT 0,
    wickets INT DEFAULT 0,
    fitnessScore FLOAT DEFAULT 0,
    matchesPlayed INT DEFAULT 0,
    notes TEXT,
    recordedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (studentId) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (batchId) REFERENCES batches(id) ON DELETE CASCADE,
    INDEX idx_studentId (studentId),
    INDEX idx_batchId (batchId),
    INDEX idx_recordedAt (recordedAt)
);

-- Matches Table
CREATE TABLE matches (
    id INT AUTO_INCREMENT PRIMARY KEY,
    batchId INT NOT NULL,
    matchDate DATE NOT NULL,
    opposingTeam VARCHAR(100),
    venue VARCHAR(100),
    result ENUM('won', 'lost', 'draw'),
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (batchId) REFERENCES batches(id) ON DELETE CASCADE,
    INDEX idx_batchId (batchId),
    INDEX idx_matchDate (matchDate)
);

-- Sample Data Insertion

-- Insert Admin User
INSERT INTO users (firstName, lastName, email, passwordHash, phone, role, createdAt)
VALUES ('Admin', 'User', 'admin@academy.com', '$2a$10$YourHashedPasswordHere', '9876543210', 'admin', NOW());

-- Insert Coach Users
INSERT INTO users (firstName, lastName, email, passwordHash, phone, role, specialization, experience, createdAt)
VALUES 
('Rahul', 'Sharma', 'coach@academy.com', '$2a$10$YourHashedPasswordHere', '9876543211', 'coach', 'Batting', 15, NOW()),
('Priya', 'Patel', 'coach2@academy.com', '$2a$10$YourHashedPasswordHere', '9876543212', 'coach', 'Bowling', 12, NOW());

-- Insert Student Users
INSERT INTO users (firstName, lastName, email, passwordHash, phone, role, dateOfBirth, studentClass, createdAt)
VALUES 
('Arjun', 'Singh', 'student@academy.com', '$2a$10$YourHashedPasswordHere', '9876543213', 'student', '2005-01-15', '10', NOW()),
('Neha', 'Gupta', 'student2@academy.com', '$2a$10$YourHashedPasswordHere', '9876543214', 'student', '2006-03-20', '9', NOW()),
('Vikram', 'Kumar', 'student3@academy.com', '$2a$10$YourHashedPasswordHere', '9876543215', 'student', '2005-06-10', '11', NOW());

-- Insert Batches
INSERT INTO batches (batchName, level, startTime, endTime, daysOfWeek, maxStudents, createdAt)
VALUES 
('Beginner Batch A', 'beginner', '09:00:00', '10:30:00', 'Monday,Wednesday,Friday', 25, NOW()),
('Intermediate Batch B', 'intermediate', '11:00:00', '12:30:00', 'Tuesday,Thursday,Saturday', 20, NOW()),
('Advanced Batch C', 'advanced', '16:00:00', '17:30:00', 'Monday,Wednesday,Friday,Saturday', 15, NOW());

-- Assign Students to Batches
INSERT INTO student_batch (studentId, batchId, assignedAt)
VALUES 
(4, 1, NOW()),
(5, 1, NOW()),
(6, 2, NOW());

-- Assign Coaches to Batches
INSERT INTO coach_batch (coachId, batchId, assignedAt)
VALUES 
(2, 1, NOW()),
(3, 2, NOW());

-- Insert Attendance Records
INSERT INTO attendance (studentId, batchId, coachId, attendanceDate, status, createdAt)
VALUES 
(4, 1, 2, '2024-01-10', 'present', NOW()),
(4, 1, 2, '2024-01-12', 'present', NOW()),
(5, 1, 2, '2024-01-10', 'absent', NOW()),
(5, 1, 2, '2024-01-12', 'present', NOW()),
(6, 2, 3, '2024-01-11', 'present', NOW());

-- Insert Performance Records
INSERT INTO performance (studentId, batchId, runs, wickets, fitnessScore, matchesPlayed, notes, recordedAt)
VALUES 
(4, 1, 250, 5, 8.5, 3, 'Good batting form', NOW()),
(5, 1, 180, 8, 7.8, 2, 'Excellent bowling', NOW()),
(6, 2, 320, 3, 9.0, 4, 'Consistent performer', NOW());

-- Insert Matches
INSERT INTO matches (batchId, matchDate, opposingTeam, venue, result, createdAt)
VALUES 
(1, '2024-01-15', 'City Academy', 'Central Ground', 'won', NOW()),
(2, '2024-01-16', 'Elite Academy', 'East Park', 'lost', NOW());

-- Create Views for Analytics

-- Student Attendance Report View
CREATE VIEW student_attendance_report AS
SELECT 
    u.id,
    u.firstName,
    u.lastName,
    b.batchName,
    COUNT(a.id) as totalClasses,
    SUM(CASE WHEN a.status = 'present' THEN 1 ELSE 0 END) as presentDays,
    ROUND((SUM(CASE WHEN a.status = 'present' THEN 1 ELSE 0 END) / COUNT(a.id)) * 100, 2) as attendancePercentage
FROM users u
JOIN student_batch sb ON u.id = sb.studentId
JOIN batches b ON sb.batchId = b.id
LEFT JOIN attendance a ON u.id = a.studentId AND b.id = a.batchId
WHERE u.role = 'student'
GROUP BY u.id, b.id;

-- Player Rankings View
CREATE VIEW player_rankings AS
SELECT 
    u.id,
    u.firstName,
    u.lastName,
    b.batchName,
    SUM(p.runs) as totalRuns,
    SUM(p.wickets) as totalWickets,
    AVG(p.fitnessScore) as avgFitnessScore,
    COUNT(p.matchesPlayed) as totalMatches,
    ROW_NUMBER() OVER (PARTITION BY b.id ORDER BY SUM(p.runs) DESC) as playerRank
FROM users u
JOIN student_batch sb ON u.id = sb.studentId
JOIN batches b ON sb.batchId = b.id
LEFT JOIN performance p ON u.id = p.studentId AND b.id = p.batchId
WHERE u.role = 'student'
GROUP BY u.id, b.id;

-- Coach Assignment View
CREATE VIEW coach_assignments AS
SELECT 
    u.id,
    u.firstName,
    u.lastName,
    b.batchName,
    b.level,
    COUNT(DISTINCT sb.studentId) as studentCount
FROM users u
JOIN coach_batch cb ON u.id = cb.coachId
JOIN batches b ON cb.batchId = b.id
LEFT JOIN student_batch sb ON b.id = sb.batchId
WHERE u.role = 'coach'
GROUP BY u.id, b.id;
