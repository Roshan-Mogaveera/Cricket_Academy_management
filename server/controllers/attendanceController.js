const pool = require('../config/database');

const markAttendance = async (req, res) => {
  try {
    const { batchId, attendanceData, date } = req.body;
    const coachId = req.user.userId;

    const connection = await pool.getConnection();

    for (const record of attendanceData) {
      const query = `
        INSERT INTO attendance (studentId, batchId, coachId, attendanceDate, status, createdAt)
        VALUES (?, ?, ?, ?, ?, NOW())
        ON DUPLICATE KEY UPDATE status = ?, updatedAt = NOW()
      `;

      await connection.query(query, [
        record.studentId,
        batchId,
        coachId,
        date || new Date().toISOString().split('T')[0],
        record.status,
        record.status,
      ]);
    }

    connection.release();

    res.json({ success: true, message: 'Attendance marked successfully' });
  } catch (error) {
    console.error('Error marking attendance:', error);
    res.status(500).json({ success: false, message: 'Failed to mark attendance' });
  }
};

const getAttendance = async (req, res) => {
  try {
    const { studentId, batchId, startDate, endDate } = req.query;
    const connection = await pool.getConnection();

    let query = 'SELECT * FROM attendance WHERE 1=1';
    const params = [];

    if (studentId) {
      query += ' AND studentId = ?';
      params.push(studentId);
    }
    if (batchId) {
      query += ' AND batchId = ?';
      params.push(batchId);
    }
    if (startDate) {
      query += ' AND attendanceDate >= ?';
      params.push(startDate);
    }
    if (endDate) {
      query += ' AND attendanceDate <= ?';
      params.push(endDate);
    }

    query += ' ORDER BY attendanceDate DESC';

    const [attendance] = await connection.query(query, params);
    connection.release();

    res.json({ success: true, data: attendance });
  } catch (error) {
    console.error('Error fetching attendance:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch attendance' });
  }
};

const getAttendancePercentage = async (req, res) => {
  try {
    const { studentId, batchId } = req.query;
    const connection = await pool.getConnection();

    const query = `
      SELECT 
        studentId,
        batchId,
        COUNT(*) as totalClasses,
        SUM(CASE WHEN status = 'present' THEN 1 ELSE 0 END) as presentDays,
        ROUND((SUM(CASE WHEN status = 'present' THEN 1 ELSE 0 END) / COUNT(*)) * 100, 2) as attendancePercentage
      FROM attendance
      WHERE studentId = ? AND batchId = ?
      GROUP BY studentId, batchId
    `;

    const [result] = await connection.query(query, [studentId, batchId]);
    connection.release();

    if (result.length === 0) {
      return res.status(404).json({ success: false, message: 'No attendance data found' });
    }

    res.json({ success: true, data: result[0] });
  } catch (error) {
    console.error('Error calculating attendance percentage:', error);
    res.status(500).json({ success: false, message: 'Failed to calculate attendance percentage' });
  }
};

const getMonthlyReport = async (req, res) => {
  try {
    const { batchId, month, year } = req.query;
    const connection = await pool.getConnection();

    const query = `
      SELECT 
        a.studentId,
        u.firstName,
        u.lastName,
        COUNT(*) as totalClasses,
        SUM(CASE WHEN a.status = 'present' THEN 1 ELSE 0 END) as presentDays,
        ROUND((SUM(CASE WHEN a.status = 'present' THEN 1 ELSE 0 END) / COUNT(*)) * 100, 2) as attendancePercentage
      FROM attendance a
      JOIN users u ON a.studentId = u.id
      WHERE a.batchId = ? AND MONTH(a.attendanceDate) = ? AND YEAR(a.attendanceDate) = ?
      GROUP BY a.studentId, u.firstName, u.lastName
      ORDER BY attendancePercentage DESC
    `;

    const [report] = await connection.query(query, [batchId, month, year]);
    connection.release();

    res.json({ success: true, data: report });
  } catch (error) {
    console.error('Error fetching monthly report:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch monthly report' });
  }
};

module.exports = {
  markAttendance,
  getAttendance,
  getAttendancePercentage,
  getMonthlyReport,
};
