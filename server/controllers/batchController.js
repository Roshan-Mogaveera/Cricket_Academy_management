const pool = require('../config/database');
const { validateBatch } = require('../utils/validators');

const getBatches = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [batches] = await connection.query(`
      SELECT b.*, 
             COUNT(DISTINCT sb.studentId) as studentCount,
             COUNT(DISTINCT cb.coachId) as coachCount
      FROM batches b
      LEFT JOIN student_batch sb ON b.id = sb.batchId
      LEFT JOIN coach_batch cb ON b.id = cb.batchId
      GROUP BY b.id
      ORDER BY b.createdAt DESC
    `);
    connection.release();

    res.json({ success: true, data: batches });
  } catch (error) {
    console.error('Error fetching batches:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch batches' });
  }
};

const getBatchById = async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();

    const [batches] = await connection.query(`
      SELECT b.*, 
             COUNT(DISTINCT sb.studentId) as studentCount,
             COUNT(DISTINCT cb.coachId) as coachCount
      FROM batches b
      LEFT JOIN student_batch sb ON b.id = sb.batchId
      LEFT JOIN coach_batch cb ON b.id = cb.batchId
      WHERE b.id = ?
      GROUP BY b.id
    `, [id]);

    if (batches.length === 0) {
      connection.release();
      return res.status(404).json({ success: false, message: 'Batch not found' });
    }

    const batch = batches[0];

    const [students] = await connection.query(`
      SELECT u.* FROM users u
      JOIN student_batch sb ON u.id = sb.studentId
      WHERE sb.batchId = ?
    `, [id]);

    const [coaches] = await connection.query(`
      SELECT u.* FROM users u
      JOIN coach_batch cb ON u.id = cb.coachId
      WHERE cb.batchId = ?
    `, [id]);

    connection.release();

    res.json({ success: true, data: { ...batch, students, coaches } });
  } catch (error) {
    console.error('Error fetching batch:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch batch' });
  }
};

const createBatch = async (req, res) => {
  try {
    const errors = validateBatch(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, message: errors.join(', ') });
    }

    const { batchName, level, startTime, endTime, daysOfWeek, maxStudents } = req.body;
    const daysString = Array.isArray(daysOfWeek) ? daysOfWeek.join(',') : daysOfWeek;

    const connection = await pool.getConnection();

    const query = `
      INSERT INTO batches (batchName, level, startTime, endTime, daysOfWeek, maxStudents, createdAt)
      VALUES (?, ?, ?, ?, ?, ?, NOW())
    `;

    const [result] = await connection.query(query, [
      batchName,
      level,
      startTime,
      endTime,
      daysString,
      maxStudents || 30,
    ]);

    connection.release();

    res.status(201).json({
      success: true,
      message: 'Batch created successfully',
      data: { id: result.insertId, ...req.body },
    });
  } catch (error) {
    console.error('Error creating batch:', error);
    res.status(500).json({ success: false, message: 'Failed to create batch' });
  }
};

const updateBatch = async (req, res) => {
  try {
    const { id } = req.params;
    const { batchName, level, startTime, endTime, daysOfWeek, maxStudents } = req.body;
    const daysString = Array.isArray(daysOfWeek) ? daysOfWeek.join(',') : daysOfWeek;

    const connection = await pool.getConnection();

    const query = `
      UPDATE batches 
      SET batchName = ?, level = ?, startTime = ?, endTime = ?, daysOfWeek = ?, maxStudents = ?
      WHERE id = ?
    `;

    const [result] = await connection.query(query, [
      batchName,
      level,
      startTime,
      endTime,
      daysString,
      maxStudents,
      id,
    ]);

    connection.release();

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Batch not found' });
    }

    res.json({ success: true, message: 'Batch updated successfully' });
  } catch (error) {
    console.error('Error updating batch:', error);
    res.status(500).json({ success: false, message: 'Failed to update batch' });
  }
};

const deleteBatch = async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();

    await connection.query('DELETE FROM student_batch WHERE batchId = ?', [id]);
    await connection.query('DELETE FROM coach_batch WHERE batchId = ?', [id]);
    await connection.query('DELETE FROM attendance WHERE batchId = ?', [id]);

    const [result] = await connection.query('DELETE FROM batches WHERE id = ?', [id]);

    connection.release();

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Batch not found' });
    }

    res.json({ success: true, message: 'Batch deleted successfully' });
  } catch (error) {
    console.error('Error deleting batch:', error);
    res.status(500).json({ success: false, message: 'Failed to delete batch' });
  }
};

module.exports = {
  getBatches,
  getBatchById,
  createBatch,
  updateBatch,
  deleteBatch,
};
