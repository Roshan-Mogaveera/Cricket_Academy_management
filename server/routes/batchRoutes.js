const express = require('express');
const router = express.Router();
const batchController = require('../controllers/batchController');
const { authenticateToken, authorizeRole } = require('../middleware/auth');

router.get('/', authenticateToken, batchController.getBatches);
router.get('/:id', authenticateToken, batchController.getBatchById);
router.post('/', authenticateToken, authorizeRole('admin'), batchController.createBatch);
router.put('/:id', authenticateToken, authorizeRole('admin'), batchController.updateBatch);
router.delete('/:id', authenticateToken, authorizeRole('admin'), batchController.deleteBatch);

module.exports = router;
