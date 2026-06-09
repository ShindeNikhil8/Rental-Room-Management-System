const complaintService = require('../services/complaintService');

const createComplaint = async (req, res, next) => {
  try {
    const complaint = await complaintService.createComplaint(req.user._id, req.body);
    res.status(201).json({ status: 'success', data: complaint });
  } catch (err) {
    next(err);
  }
};

const getComplaints = async (req, res, next) => {
  try {
    const result = await complaintService.getComplaints(req.user._id, req.query);
    res.json({ status: 'success', data: result });
  } catch (err) {
    next(err);
  }
};

const updateComplaint = async (req, res, next) => {
  try {
    const complaint = await complaintService.updateComplaint(req.user._id, req.params.id, req.body);
    res.json({ status: 'success', data: complaint });
  } catch (err) {
    next(err);
  }
};

module.exports = { createComplaint, getComplaints, updateComplaint };