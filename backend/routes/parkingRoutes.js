const express = require('express');
const router = express.Router();
const { getAllSlots, getZones, bookSlot } = require('../controllers/parkingController');
const { protect } = require('../middleware/authMiddleware');

router.get('/slots', protect, getAllSlots);
router.get('/zones', protect, getZones);
router.post('/book', protect, bookSlot);

module.exports = router;
