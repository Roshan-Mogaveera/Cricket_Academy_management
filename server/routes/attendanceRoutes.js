const express = require('express');
const router = express.Router();
const attendanceController = require('../controllers/attendanceController');
const { authenticateToken, authorizeRole } = require('../middleware/auth');

router.post('/mark', authenticateToken, authorizeRole('coach'), attendanceController.markAttendance);
router.get('/', authenticateToken, attendanceController.getAttendance);
router.get('/percentage', authenticateToken, attendanceController.getAttendancePercentage);
router.get('/report/monthly', authenticateToken, attendanceController.getMonthlyReport);

module.exports = router;
