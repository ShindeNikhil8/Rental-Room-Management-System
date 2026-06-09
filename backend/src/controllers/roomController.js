const roomService = require('../services/roomService');
const ApiError = require('../utils/ApiError');

const createRoom = async (req, res, next) => {
  try {
    const room = await roomService.createRoom(req.user._id, req.params.propertyId, req.body);
    res.status(201).json({ status: 'success', data: room });
  } catch (error) {
    next(new ApiError(error.message, 400));
  }
};

const getRooms = async (req, res, next) => {
  try {
    const rooms = await roomService.getRooms(req.user._id, { ...req.query, propertyId: req.params.propertyId });
    res.json({ status: 'success', data: rooms });
  } catch (error) {
    next(error);
  }
};

const getRoom = async (req, res, next) => {
  try {
    const room = await roomService.getRoomById(req.user._id, req.params.id);
    if (!room) {
      return next(new ApiError('Room not found', 404));
    }
    res.json({ status: 'success', data: room });
  } catch (error) {
    next(error);
  }
};

const updateRoom = async (req, res, next) => {
  try {
    const room = await roomService.updateRoom(req.user._id, req.params.id, req.body);
    if (!room) {
      return next(new ApiError('Room not found', 404));
    }
    res.json({ status: 'success', data: room });
  } catch (error) {
    next(new ApiError(error.message, 400));
  }
};

const deleteRoom = async (req, res, next) => {
  try {
    const room = await roomService.deleteRoom(req.user._id, req.params.id);
    if (!room) {
      return next(new ApiError('Room not found', 404));
    }
    res.json({ status: 'success', message: 'Room removed' });
  } catch (error) {
    next(error);
  }
};

module.exports = { createRoom, getRooms, getRoom, updateRoom, deleteRoom };
