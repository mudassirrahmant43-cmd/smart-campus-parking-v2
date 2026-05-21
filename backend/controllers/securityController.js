const { SecurityLog } = require('../models');
const logger = require('../config/logger');

// @desc    Get security logs
// @route   GET /api/security/logs
// @access  Private/Security
const getLogs = async (req, res) => {
  try {
    const logs = await SecurityLog.findAll({
      order: [['timestamp', 'DESC']],
      limit: 100
    });
    res.json({ success: true, data: logs });
  } catch (error) {
    logger.error('Error fetching security logs:', error);
    res.status(500).json({ success: false, error: 'Server error' });
  }
};

module.exports = { getLogs };
