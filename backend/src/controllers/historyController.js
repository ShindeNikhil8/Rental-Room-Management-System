const historyService = require('../services/historyService');

const getHistory = async (req, res, next) => {
  try {
    const history = await historyService.getHistory(req.user._id, req.query);
    res.json({ status: 'success', data: history });
  } catch (error) {
    next(error);
  }
};

module.exports = { getHistory };