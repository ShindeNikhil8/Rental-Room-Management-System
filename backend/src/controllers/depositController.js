const depositService = require('../services/depositService');

const createDeposit = async (req, res, next) => {
  try {
    const deposit = await depositService.createDeposit(req.user.id, req.body);
    res.status(201).json({ item: deposit });
  } catch (err) {
    next(err);
  }
};

const getDeposits = async (req, res, next) => {
  try {
    const result = await depositService.getDeposits(req.user.id, req.query);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

const updateDeposit = async (req, res, next) => {
  try {
    const deposit = await depositService.updateDeposit(req.user.id, req.params.id, req.body);
    res.json({ item: deposit });
  } catch (err) {
    next(err);
  }
};

module.exports = { createDeposit, getDeposits, updateDeposit };
