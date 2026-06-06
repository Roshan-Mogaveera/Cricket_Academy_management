const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const { authenticateToken, authorizeRole } = require('../middleware/auth');

router.get('/admin', authenticateToken, authorizeRole('admin'), dashboardController.getAdminDashboard);
router.get('/coach', authenticateToken, authorizeRole('coach'), dashboardController.getCoachDashboard);
router.get('/student', authenticateToken, authorizeRole('student'), dashboardController.getStudentDashboard);

module.exports = router;
