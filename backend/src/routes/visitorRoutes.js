const express = require('express');
const visitorController = require('../controllers/visitorController');
const { authenticate, authorizeRoles } = require('../middlewares/authMiddleware');
const { validateVisitorCreate } = require('../validations/visitorValidation');

const router = express.Router();
router.use(authenticate, authorizeRoles('owner'));
router.post('/', validateVisitorCreate, visitorController.createVisitor);
router.get('/', visitorController.getVisitors);
router.put('/:id', visitorController.updateVisitor);

module.exports = router;