const { Infrastructure } = require('../models');
const logger = require('../config/logger');

// @desc    Get infrastructure status
// @route   GET /api/infrastructure/status
// @access  Private
const getStatus = async (req, res) => {
  try {
    const infra = await Infrastructure.findAll();
    res.json({ success: true, data: infra });
  } catch (error) {
    logger.error('Error fetching infrastructure:', error);
    res.status(500).json({ success: false, error: 'Server error' });
  }
};

module.exports = { getStatus };
