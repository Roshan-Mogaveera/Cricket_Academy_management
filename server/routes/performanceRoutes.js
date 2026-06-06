const express = require('express');
const router = express.Router();
const performanceController = require('../controllers/performanceController');
const { authenticateToken, authorizeRole } = require('../middleware/auth');

router.post('/', authenticateToken, authorizeRole('coach', 'admin'), performanceController.addPerformance);
router.get('/', authenticateToken, performanceController.getPerformance);
router.get('/rankings', authenticateToken, performanceController.getPlayerRankings);
router.put('/:id', authenticateToken, authorizeRole('coach', 'admin'), performanceController.updatePerformance);

module.exports = router;
