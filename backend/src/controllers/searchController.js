const searchService = require('../services/searchService');

const searchAll = async (req, res, next) => {
  try {
    const results = await searchService.searchAll(req.user._id, req.query);
    res.json({ status: 'success', data: results });
  } catch (error) {
    next(error);
  }
};

module.exports = { searchAll };