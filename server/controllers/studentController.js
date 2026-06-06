const pool = require('../config/database');
const { validateStudent } = require('../utils/validators');

const getStudents = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [students] = await connection.query(`
      SELECT u.*, sb.batchId 
      FROM users u 
      LEFT JOIN student_batch sb ON u.id = sb.studentId 
      WHERE u.role = 'student'
    `);
    connection.release();

    res.json({ success: true, data: students });
  } catch (error) {
    console.error('Error fetching students:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch students' });
  }
};

const getStudentById = async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();

    const [students] = await connection.query(`
      SELECT u.*, sb.batchId 
      FROM users u 
      LEFT JOIN student_batch sb ON u.id = sb.studentId 
      WHERE u.id = ? AND u.role = 'student'
    `, [id]);

    connection.release();

    if (students.length === 0) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }

    res.json({ success: true, data: students[0] });
  } catch (error) {
    console.error('Error fetching student:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch student' });
  }
};

const createStudent = async (req, res) => {
  try {
    const errors = validateStudent(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, message: errors.join(', ') });
    }

    const { firstName, lastName, email, phone, dateOfBirth, studentClass, password } = req.body;
    const bcrypt = require('bcryptjs');

    const connection = await pool.getConnection();

    const [existingUser] = await connection.query('SELECT * FROM users WHERE email = ?', [email]);
    if (existingUser.length > 0) {
      connection.release();
      return res.status(400).json({ success: false, message: 'Email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password || 'student123', 10);

    const query = `
      INSERT INTO users (firstName, lastName, email, passwordHash, phone, role, dateOfBirth, studentClass, createdAt)
      VALUES (?, ?, ?, ?, ?, 'student', ?, ?, NOW())
    `;

    const [result] = await connection.query(query, [
      firstName,
      lastName,
      email,
      hashedPassword,
      phone,
      dateOfBirth,
      studentClass,
    ]);

    connection.release();

    res.status(201).json({
      success: true,
      message: 'Student created successfully',
      data: { id: result.insertId, ...req.body },
    });
  } catch (error) {
    console.error('Error creating student:', error);
    res.status(500).json({ success: false, message: 'Failed to create student' });
  }
};

const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { firstName, lastName, phone, dateOfBirth, studentClass } = req.body;

    const connection = await pool.getConnection();

    const query = `
      UPDATE users 
      SET firstName = ?, lastName = ?, phone = ?, dateOfBirth = ?, studentClass = ?
      WHERE id = ? AND role = 'student'
    `;

    const [result] = await connection.query(query, [
      firstName,
      lastName,
      phone,
      dateOfBirth,
      studentClass,
      id,
    ]);

    connection.release();

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }

    res.json({ success: true, message: 'Student updated successfully' });
  } catch (error) {
    console.error('Error updating student:', error);
    res.status(500).json({ success: false, message: 'Failed to update student' });
  }
};

const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();

    await connection.query('DELETE FROM student_batch WHERE studentId = ?', [id]);
    await connection.query('DELETE FROM attendance WHERE studentId = ?', [id]);
    await connection.query('DELETE FROM performance WHERE studentId = ?', [id]);

    const [result] = await connection.query('DELETE FROM users WHERE id = ? AND role = ?', [id, 'student']);

    connection.release();

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }

    res.json({ success: true, message: 'Student deleted successfully' });
  } catch (error) {
    console.error('Error deleting student:', error);
    res.status(500).json({ success: false, message: 'Failed to delete student' });
  }
};

const assignStudentToBatch = async (req, res) => {
  try {
    const { studentId, batchId } = req.body;

    const connection = await pool.getConnection();

    const [existingAssignment] = await connection.query(
      'SELECT * FROM student_batch WHERE studentId = ? AND batchId = ?',
      [studentId, batchId]
    );

    if (existingAssignment.length > 0) {
      connection.release();
      return res.status(400).json({ success: false, message: 'Student already assigned to this batch' });
    }

    const query = 'INSERT INTO student_batch (studentId, batchId, assignedAt) VALUES (?, ?, NOW())';
    const [result] = await connection.query(query, [studentId, batchId]);

    connection.release();

    res.status(201).json({
      success: true,
      message: 'Student assigned to batch successfully',
      data: { studentId, batchId },
    });
  } catch (error) {
    console.error('Error assigning student to batch:', error);
    res.status(500).json({ success: false, message: 'Failed to assign student to batch' });
  }
};

module.exports = {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
  assignStudentToBatch,
};
