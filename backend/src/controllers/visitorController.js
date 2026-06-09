const visitorService = require('../services/visitorService');

const createVisitor = async (req, res, next) => {
  try {
    const visitor = await visitorService.createVisitor(req.user._id, req.body);
    res.status(201).json({ status: 'success', data: visitor });
  } catch (err) {
    next(err);
  }
};

const getVisitors = async (req, res, next) => {
  try {
    const result = await visitorService.getVisitors(req.user._id, req.query);
    res.json({ status: 'success', data: result });
  } catch (err) {
    next(err);
  }
};

const updateVisitor = async (req, res, next) => {
  try {
    const visitor = await visitorService.updateVisitor(req.user._id, req.params.id, req.body);
    res.json({ status: 'success', data: visitor });
  } catch (err) {
    next(err);
  }
};

module.exports = { createVisitor, getVisitors, updateVisitor };