const express = require('express');
const router = express.Router();
const coachController = require('../controllers/coachController');
const { authenticateToken, authorizeRole } = require('../middleware/auth');

router.get('/', authenticateToken, authorizeRole('admin'), coachController.getCoaches);
router.get('/:id', authenticateToken, coachController.getCoachById);
router.post('/', authenticateToken, authorizeRole('admin'), coachController.createCoach);
router.put('/:id', authenticateToken, authorizeRole('admin'), coachController.updateCoach);
router.delete('/:id', authenticateToken, authorizeRole('admin'), coachController.deleteCoach);
router.post('/assign-batch', authenticateToken, authorizeRole('admin'), coachController.assignCoachToBatch);

module.exports = router;
