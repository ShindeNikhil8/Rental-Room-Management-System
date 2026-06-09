const express = require('express');
const complaintController = require('../controllers/complaintController');
const { authenticate, authorizeRoles } = require('../middlewares/authMiddleware');
const { validateComplaintCreate } = require('../validations/complaintValidation');

const router = express.Router();
router.use(authenticate, authorizeRoles('owner'));
router.post('/', validateComplaintCreate, complaintController.createComplaint);
router.get('/', complaintController.getComplaints);
router.put('/:id', complaintController.updateComplaint);

module.exports = router;