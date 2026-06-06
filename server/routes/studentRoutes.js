const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const { authenticateToken, authorizeRole } = require('../middleware/auth');

router.get('/', authenticateToken, authorizeRole('admin', 'coach'), studentController.getStudents);
router.get('/:id', authenticateToken, studentController.getStudentById);
router.post('/', authenticateToken, authorizeRole('admin'), studentController.createStudent);
router.put('/:id', authenticateToken, authorizeRole('admin'), studentController.updateStudent);
router.delete('/:id', authenticateToken, authorizeRole('admin'), studentController.deleteStudent);
router.post('/assign-batch', authenticateToken, authorizeRole('admin'), studentController.assignStudentToBatch);

module.exports = router;
