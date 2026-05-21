const express = require('express');
const router = express.Router();
const { getLogs } = require('../controllers/securityController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.get('/logs', protect, authorize('Admin', 'Security'), getLogs);

module.exports = router;
