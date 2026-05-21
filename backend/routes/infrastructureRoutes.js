const express = require('express');
const router = express.Router();
const { getStatus } = require('../controllers/infrastructureController');
const { protect } = require('../middleware/authMiddleware');

router.get('/status', protect, getStatus);

module.exports = router;
