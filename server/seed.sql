USE cricket_academy;

-- Clear existing data just in case
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE performance;
TRUNCATE TABLE attendance;
TRUNCATE TABLE matches;
TRUNCATE TABLE coach_batch;
TRUNCATE TABLE student_batch;
TRUNCATE TABLE batches;
TRUNCATE TABLE users;
SET FOREIGN_KEY_CHECKS = 1;

-- Insert Admin User
INSERT INTO users (firstName, lastName, email, passwordHash, phone, role, createdAt)
VALUES ('Admin', 'User', 'admin@academy.com', '$2a$10$qMYFX1VjRprxK/FBX/dx6O9YKrEFw5QnrUXokW2Bi0omyIskCbqku', '9876543210', 'admin', NOW());

-- Insert Coach Users
INSERT INTO users (firstName, lastName, email, passwordHash, phone, role, specialization, experience, createdAt)
VALUES 
('Rahul', 'Sharma', 'coach@academy.com', '$2a$10$qMYFX1VjRprxK/FBX/dx6O9YKrEFw5QnrUXokW2Bi0omyIskCbqku', '9876543211', 'coach', 'Batting', 15, NOW()),
('Priya', 'Patel', 'coach2@academy.com', '$2a$10$qMYFX1VjRprxK/FBX/dx6O9YKrEFw5QnrUXokW2Bi0omyIskCbqku', '9876543212', 'coach', 'Bowling', 12, NOW());

-- Insert Student Users
INSERT INTO users (firstName, lastName, email, passwordHash, phone, role, dateOfBirth, studentClass, createdAt)
VALUES 
('Arjun', 'Singh', 'student@academy.com', '$2a$10$qMYFX1VjRprxK/FBX/dx6O9YKrEFw5QnrUXokW2Bi0omyIskCbqku', '9876543213', 'student', '2005-01-15', '10', NOW()),
('Neha', 'Gupta', 'student2@academy.com', '$2a$10$qMYFX1VjRprxK/FBX/dx6O9YKrEFw5QnrUXokW2Bi0omyIskCbqku', '9876543214', 'student', '2006-03-20', '9', NOW()),
('Vikram', 'Kumar', 'student3@academy.com', '$2a$10$qMYFX1VjRprxK/FBX/dx6O9YKrEFw5QnrUXokW2Bi0omyIskCbqku', '9876543215', 'student', '2005-06-10', '11', NOW());

-- Insert Batches
INSERT INTO batches (batchName, level, startTime, endTime, daysOfWeek, maxStudents, createdAt)
VALUES 
('Beginner Batch A', 'beginner', '09:00:00', '10:30:00', 'Monday,Wednesday,Friday', 25, NOW()),
('Intermediate Batch B', 'intermediate', '11:00:00', '12:30:00', 'Tuesday,Thursday,Saturday', 20, NOW()),
('Advanced Batch C', 'advanced', '16:00:00', '17:30:00', 'Monday,Wednesday,Friday,Saturday', 15, NOW());

-- Assign Students to Batches (using standard auto-increment IDs 4,5,6 depending on inserts)
INSERT INTO student_batch (studentId, batchId, assignedAt)
VALUES (4, 1, NOW()), (5, 1, NOW()), (6, 2, NOW());

-- Assign Coaches to Batches
INSERT INTO coach_batch (coachId, batchId, assignedAt)
VALUES (2, 1, NOW()), (3, 2, NOW());

-- Insert Attendance Records
INSERT INTO attendance (studentId, batchId, coachId, attendanceDate, status, createdAt)
VALUES 
(4, 1, 2, '2024-01-10', 'present', NOW()),
(4, 1, 2, '2024-01-12', 'present', NOW()),
(5, 1, 2, '2024-01-10', 'absent', NOW()),
(5, 1, 2, '2024-01-12', 'present', NOW()),
(6, 2, 3, '2024-01-11', 'present', NOW());

-- Insert Performance
INSERT INTO performance (studentId, batchId, runs, wickets, fitnessScore, matchesPlayed, notes, recordedAt)
VALUES 
(4, 1, 250, 5, 8.5, 3, 'Good batting form', NOW()),
(5, 1, 180, 8, 7.8, 2, 'Excellent bowling', NOW()),
(6, 2, 320, 3, 9.0, 4, 'Consistent performer', NOW());
