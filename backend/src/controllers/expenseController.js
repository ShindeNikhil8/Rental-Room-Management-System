const expenseService = require('../services/expenseService');

const createExpense = async (req, res, next) => {
  try {
    const expense = await expenseService.createExpense(req.user._id, req.body);
    res.status(201).json({ status: 'success', data: expense });
  } catch (err) {
    next(err);
  }
};

const getExpenses = async (req, res, next) => {
  try {
    const result = await expenseService.getExpenses(req.user._id, req.query);
    res.json({ status: 'success', data: result });
  } catch (err) {
    next(err);
  }
};

const updateExpense = async (req, res, next) => {
  try {
    const expense = await expenseService.updateExpense(req.user._id, req.params.id, req.body);
    res.json({ status: 'success', data: expense });
  } catch (err) {
    next(err);
  }
};

module.exports = { createExpense, getExpenses, updateExpense };