const dashboardService = require('../services/dashboardService');
const ApiError = require('../utils/ApiError');

const getSummary = async (req, res, next) => {
  try {
    const summary = await dashboardService.getDashboardSummary(req.user._id);
    res.json({ status: 'success', data: summary });
  } catch (error) {
    next(new ApiError(error.message, 500));
  }
};

module.exports = { getSummary };
