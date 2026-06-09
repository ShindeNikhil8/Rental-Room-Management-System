const express = require('express');
const expenseController = require('../controllers/expenseController');
const { authenticate, authorizeRoles } = require('../middlewares/authMiddleware');
const { validateExpenseCreate } = require('../validations/expenseValidation');

const router = express.Router();
router.use(authenticate, authorizeRoles('owner'));
router.post('/', validateExpenseCreate, expenseController.createExpense);
router.get('/', expenseController.getExpenses);
router.put('/:id', expenseController.updateExpense);

module.exports = router;