const pool = require('../config/database');
const { validateCoach } = require('../utils/validators');
const bcrypt = require('bcryptjs');

const getCoaches = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [coaches] = await connection.query(`
      SELECT u.*, cb.batchId 
      FROM users u 
      LEFT JOIN coach_batch cb ON u.id = cb.coachId 
      WHERE u.role = 'coach'
    `);
    connection.release();

    res.json({ success: true, data: coaches });
  } catch (error) {
    console.error('Error fetching coaches:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch coaches' });
  }
};

const getCoachById = async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();

    const [coaches] = await connection.query(`
      SELECT u.*, cb.batchId 
      FROM users u 
      LEFT JOIN coach_batch cb ON u.id = cb.coachId 
      WHERE u.id = ? AND u.role = 'coach'
    `, [id]);

    connection.release();

    if (coaches.length === 0) {
      return res.status(404).json({ success: false, message: 'Coach not found' });
    }

    res.json({ success: true, data: coaches[0] });
  } catch (error) {
    console.error('Error fetching coach:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch coach' });
  }
};

const createCoach = async (req, res) => {
  try {
    const errors = validateCoach(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, message: errors.join(', ') });
    }

    const { firstName, lastName, email, phone, specialization, experience, password } = req.body;

    const connection = await pool.getConnection();

    const [existingUser] = await connection.query('SELECT * FROM users WHERE email = ?', [email]);
    if (existingUser.length > 0) {
      connection.release();
      return res.status(400).json({ success: false, message: 'Email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password || 'coach123', 10);

    const query = `
      INSERT INTO users (firstName, lastName, email, passwordHash, phone, role, specialization, experience, createdAt)
      VALUES (?, ?, ?, ?, ?, 'coach', ?, ?, NOW())
    `;

    const [result] = await connection.query(query, [
      firstName,
      lastName,
      email,
      hashedPassword,
      phone,
      specialization,
      experience || 0,
    ]);

    connection.release();

    res.status(201).json({
      success: true,
      message: 'Coach created successfully',
      data: { id: result.insertId, ...req.body },
    });
  } catch (error) {
    console.error('Error creating coach:', error);
    res.status(500).json({ success: false, message: 'Failed to create coach' });
  }
};

const updateCoach = async (req, res) => {
  try {
    const { id } = req.params;
    const { firstName, lastName, phone, specialization, experience } = req.body;

    const connection = await pool.getConnection();

    const query = `
      UPDATE users 
      SET firstName = ?, lastName = ?, phone = ?, specialization = ?, experience = ?
      WHERE id = ? AND role = 'coach'
    `;

    const [result] = await connection.query(query, [
      firstName,
      lastName,
      phone,
      specialization,
      experience,
      id,
    ]);

    connection.release();

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Coach not found' });
    }

    res.json({ success: true, message: 'Coach updated successfully' });
  } catch (error) {
    console.error('Error updating coach:', error);
    res.status(500).json({ success: false, message: 'Failed to update coach' });
  }
};

const deleteCoach = async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();

    await connection.query('DELETE FROM coach_batch WHERE coachId = ?', [id]);
    await connection.query('DELETE FROM attendance WHERE coachId = ?', [id]);

    const [result] = await connection.query('DELETE FROM users WHERE id = ? AND role = ?', [id, 'coach']);

    connection.release();

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Coach not found' });
    }

    res.json({ success: true, message: 'Coach deleted successfully' });
  } catch (error) {
    console.error('Error deleting coach:', error);
    res.status(500).json({ success: false, message: 'Failed to delete coach' });
  }
};

const assignCoachToBatch = async (req, res) => {
  try {
    const { coachId, batchId } = req.body;

    const connection = await pool.getConnection();

    const [existingAssignment] = await connection.query(
      'SELECT * FROM coach_batch WHERE coachId = ? AND batchId = ?',
      [coachId, batchId]
    );

    if (existingAssignment.length > 0) {
      connection.release();
      return res.status(400).json({ success: false, message: 'Coach already assigned to this batch' });
    }

    const query = 'INSERT INTO coach_batch (coachId, batchId, assignedAt) VALUES (?, ?, NOW())';
    const [result] = await connection.query(query, [coachId, batchId]);

    connection.release();

    res.status(201).json({
      success: true,
      message: 'Coach assigned to batch successfully',
      data: { coachId, batchId },
    });
  } catch (error) {
    console.error('Error assigning coach to batch:', error);
    res.status(500).json({ success: false, message: 'Failed to assign coach to batch' });
  }
};

module.exports = {
  getCoaches,
  getCoachById,
  createCoach,
  updateCoach,
  deleteCoach,
  assignCoachToBatch,
};
