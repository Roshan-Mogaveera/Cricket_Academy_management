const pool = require('../config/database');

const getAdminDashboard = async (req, res) => {
  try {
    const connection = await pool.getConnection();

    const [studentCount] = await connection.query('SELECT COUNT(*) as count FROM users WHERE role = ?', ['student']);
    const [coachCount] = await connection.query('SELECT COUNT(*) as count FROM users WHERE role = ?', ['coach']);
    const [batchCount] = await connection.query('SELECT COUNT(*) as count FROM batches');
    const [attendanceData] = await connection.query(`
      SELECT 
        COUNT(*) as totalRecords,
        SUM(CASE WHEN status = 'present' THEN 1 ELSE 0 END) as presentCount
      FROM attendance
    `);

    // Real Chart Data Logic
    const chartData = [
      { name: 'Week 1', students: 0, attendance: 0 },
      { name: 'Week 2', students: 0, attendance: 0 },
      { name: 'Week 3', students: 0, attendance: 0 },
      { name: 'Week 4', students: 0, attendance: 0 },
    ];

    // Calculate real cumulative growth
    const [studentsData] = await connection.query(`SELECT DAY(createdAt) as day FROM users WHERE role = 'student'`);
    const studentCounts = [0,0,0,0];
    studentsData.forEach(row => {
      const weekIdx = Math.min(Math.floor((row.day - 1) / 7), 3);
      studentCounts[weekIdx]++;
    });

    let runningTotal = 0;
    chartData.forEach((week, i) => {
      runningTotal += studentCounts[i];
      week.students = runningTotal;
    });

    // Calculate real weekly attendance
    const [attendanceRows] = await connection.query(`SELECT DAY(attendanceDate) as day FROM attendance WHERE status = 'present'`);
    attendanceRows.forEach(row => {
      const weekIdx = Math.min(Math.floor((row.day - 1) / 7), 3);
      chartData[weekIdx].attendance++;
    });

    connection.release();

    res.json({
      success: true,
      data: {
        totalStudents: studentCount[0].count,
        totalCoaches: coachCount[0].count,
        totalBatches: batchCount[0].count,
        totalAttendance: attendanceData[0].totalRecords,
        presentCount: attendanceData[0].presentCount,
        chartData
      },
    });
  } catch (error) {
    console.error('Error fetching admin dashboard:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch dashboard data' });
  }
};

const getCoachDashboard = async (req, res) => {
  try {
    const coachId = req.user.userId;
    const connection = await pool.getConnection();

    const [assignedBatches] = await connection.query(`
      SELECT b.* FROM batches b
      JOIN coach_batch cb ON b.id = cb.batchId
      WHERE cb.coachId = ?
    `, [coachId]);

    const [students] = await connection.query(`
      SELECT DISTINCT u.* FROM users u
      JOIN student_batch sb ON u.id = sb.studentId
      WHERE sb.batchId IN (
        SELECT b.id FROM batches b
        JOIN coach_batch cb ON b.id = cb.batchId
        WHERE cb.coachId = ?
      )
    `, [coachId]);

    connection.release();

    res.json({
      success: true,
      data: {
        assignedBatches,
        totalStudents: students.length,
        students,
        totalBatches: assignedBatches.length,
      },
    });
  } catch (error) {
    console.error('Error fetching coach dashboard:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch coach dashboard' });
  }
};

const getStudentDashboard = async (req, res) => {
  try {
    const studentId = req.user.userId;
    const connection = await pool.getConnection();

    const [assignedBatches] = await connection.query(`
      SELECT b.* FROM batches b
      JOIN student_batch sb ON b.id = sb.batchId
      WHERE sb.studentId = ?
    `, [studentId]);

    const [performance] = await connection.query(`
      SELECT * FROM performance
      WHERE studentId = ?
      ORDER BY recordedAt DESC
      LIMIT 5
    `, [studentId]);

    const [attendance] = await connection.query(`
      SELECT 
        COUNT(*) as totalClasses,
        SUM(CASE WHEN status = 'present' THEN 1 ELSE 0 END) as presentDays
      FROM attendance
      WHERE studentId = ?
    `, [studentId]);

    connection.release();

    res.json({
      success: true,
      data: {
        assignedBatches,
        performance,
        attendance: attendance[0],
      },
    });
  } catch (error) {
    console.error('Error fetching student dashboard:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch student dashboard' });
  }
};

module.exports = {
  getAdminDashboard,
  getCoachDashboard,
  getStudentDashboard,
};
