const Expense = require('../models/Expense');

const createExpense = async (ownerId, data) => {
  return Expense.create({ owner: ownerId, ...data });
};

const getExpenses = async (ownerId, query = {}) => {
  const { page = 1, limit = 20, search, propertyId, category, status, archived } = query;
  const filter = { owner: ownerId };
  if (propertyId) filter.property = propertyId;
  if (category) filter.category = category;
  if (status) filter.status = status;
  if (archived === 'true') filter.archived = true;
  else if (archived === 'false' || archived === undefined) filter.archived = false;
  if (search) {
    filter.$or = [
      { vendor: { $regex: search, $options: 'i' } },
      { notes: { $regex: search, $options: 'i' } },
      { category: { $regex: search, $options: 'i' } }
    ];
  }
  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Expense.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).populate('property room'),
    Expense.countDocuments(filter)
  ]);
  return { items, total, page: Number(page), limit: Number(limit) };
};

const updateExpense = async (ownerId, expenseId, updateData) => {
  const expense = await Expense.findOneAndUpdate({ _id: expenseId, owner: ownerId }, updateData, { new: true });
  if (!expense) throw new Error('Expense not found');
  return expense;
};

module.exports = { createExpense, getExpenses, updateExpense };