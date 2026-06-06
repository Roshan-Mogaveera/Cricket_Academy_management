const pool = require('../config/database');

const addPerformance = async (req, res) => {
  try {
    const { studentId, batchId, runs, wickets, fitnessScore, matchesPlayed, notes } = req.body;

    const connection = await pool.getConnection();

    const query = `
      INSERT INTO performance (studentId, batchId, runs, wickets, fitnessScore, matchesPlayed, notes, recordedAt)
      VALUES (?, ?, ?, ?, ?, ?, ?, NOW())
    `;

    const [result] = await connection.query(query, [
      studentId,
      batchId,
      runs || 0,
      wickets || 0,
      fitnessScore || 0,
      matchesPlayed || 0,
      notes || '',
    ]);

    connection.release();

    res.status(201).json({
      success: true,
      message: 'Performance record added successfully',
      data: { id: result.insertId, ...req.body },
    });
  } catch (error) {
    console.error('Error adding performance:', error);
    res.status(500).json({ success: false, message: 'Failed to add performance record' });
  }
};

const getPerformance = async (req, res) => {
  try {
    const { studentId, batchId } = req.query;
    const connection = await pool.getConnection();

    let query = 'SELECT * FROM performance WHERE 1=1';
    const params = [];

    if (studentId) {
      query += ' AND studentId = ?';
      params.push(studentId);
    }
    if (batchId) {
      query += ' AND batchId = ?';
      params.push(batchId);
    }

    query += ' ORDER BY recordedAt DESC';

    const [performance] = await connection.query(query, params);
    connection.release();

    res.json({ success: true, data: performance });
  } catch (error) {
    console.error('Error fetching performance:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch performance' });
  }
};

const getPlayerRankings = async (req, res) => {
  try {
    const { batchId } = req.query;
    const connection = await pool.getConnection();

    const query = `
      SELECT 
        p.studentId,
        u.firstName,
        u.lastName,
        SUM(p.runs) as totalRuns,
        SUM(p.wickets) as totalWickets,
        AVG(p.fitnessScore) as avgFitnessScore,
        COUNT(p.matchesPlayed) as totalMatches,
        ROW_NUMBER() OVER (ORDER BY SUM(p.runs) DESC) as rank
      FROM performance p
      JOIN users u ON p.studentId = u.id
      WHERE p.batchId = ?
      GROUP BY p.studentId, u.firstName, u.lastName
      ORDER BY totalRuns DESC
    `;

    const [rankings] = await connection.query(query, [batchId]);
    connection.release();

    res.json({ success: true, data: rankings });
  } catch (error) {
    console.error('Error fetching player rankings:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch player rankings' });
  }
};

const updatePerformance = async (req, res) => {
  try {
    const { id } = req.params;
    const { runs, wickets, fitnessScore, matchesPlayed, notes } = req.body;

    const connection = await pool.getConnection();

    const query = `
      UPDATE performance 
      SET runs = ?, wickets = ?, fitnessScore = ?, matchesPlayed = ?, notes = ?, updatedAt = NOW()
      WHERE id = ?
    `;

    const [result] = await connection.query(query, [
      runs,
      wickets,
      fitnessScore,
      matchesPlayed,
      notes,
      id,
    ]);

    connection.release();

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Performance record not found' });
    }

    res.json({ success: true, message: 'Performance updated successfully' });
  } catch (error) {
    console.error('Error updating performance:', error);
    res.status(500).json({ success: false, message: 'Failed to update performance' });
  }
};

module.exports = {
  addPerformance,
  getPerformance,
  getPlayerRankings,
  updatePerformance,
};
