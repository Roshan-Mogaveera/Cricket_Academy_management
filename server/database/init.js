const pool = require('../config/database');

const initializeDatabase = async () => {
  const connection = await pool.getConnection();

  try {
    // Users table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS users (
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
        INDEX (email),
        INDEX (role)
      )
    `);

    // Batches table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS batches (
        id INT AUTO_INCREMENT PRIMARY KEY,
        batchName VARCHAR(100) NOT NULL,
        level ENUM('beginner', 'intermediate', 'advanced') NOT NULL,
        startTime TIME NOT NULL,
        endTime TIME NOT NULL,
        daysOfWeek VARCHAR(100),
        maxStudents INT DEFAULT 30,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    // Student Batch Junction
    await connection.query(`
      CREATE TABLE IF NOT EXISTS student_batch (
        id INT AUTO_INCREMENT PRIMARY KEY,
        studentId INT NOT NULL,
        batchId INT NOT NULL,
        assignedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (studentId) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (batchId) REFERENCES batches(id) ON DELETE CASCADE,
        UNIQUE KEY unique_assignment (studentId, batchId)
      )
    `);

    // Coach Batch Junction
    await connection.query(`
      CREATE TABLE IF NOT EXISTS coach_batch (
        id INT AUTO_INCREMENT PRIMARY KEY,
        coachId INT NOT NULL,
        batchId INT NOT NULL,
        assignedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (coachId) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (batchId) REFERENCES batches(id) ON DELETE CASCADE,
        UNIQUE KEY unique_assignment (coachId, batchId)
      )
    `);

    // Attendance table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS attendance (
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
        INDEX (attendanceDate)
      )
    `);

    // Performance table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS performance (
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
        INDEX (studentId)
      )
    `);

    // Matches table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS matches (
        id INT AUTO_INCREMENT PRIMARY KEY,
        batchId INT NOT NULL,
        matchDate DATE NOT NULL,
        opposingTeam VARCHAR(100),
        venue VARCHAR(100),
        result ENUM('won', 'lost', 'draw'),
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (batchId) REFERENCES batches(id) ON DELETE CASCADE
      )
    `);

    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Error initializing database:', error);
  } finally {
    connection.release();
  }
};

module.exports = initializeDatabase;
