const jwt = require('jsonwebtoken');
const authService = require('../services/authService');
const config = require('../config');
const ApiError = require('../utils/ApiError');

const login = async (req, res, next) => {
  try {
    const { phoneNumber, password } = req.body;
    const ipAddress = req.ip || req.connection.remoteAddress;
    const { user, type, accessToken, refreshToken } = await authService.loginUser({ phoneNumber, password }, ipAddress);

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: config.nodeEnv === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    res.json({
      status: 'success',
      data: {
        user: { id: user._id, name: user.fullName || user.name, phoneNumber: user.phoneNumber, role: type },
        accessToken
      }
    });
  } catch (error) {
    next(new ApiError(error.message, 401));
  }
};

const refreshToken = async (req, res, next) => {
  try {
    const token = req.cookies.refreshToken;
    if (!token) {
      throw new Error('Refresh token missing');
    }
    const ipAddress = req.ip || req.connection.remoteAddress;
    const { owner, accessToken, refreshToken: newRefreshToken } = await authService.refreshAuthToken(token, ipAddress);

    res.cookie('refreshToken', newRefreshToken, {
      httpOnly: true,
      secure: config.nodeEnv === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    res.json({
      status: 'success',
      data: {
        owner: { id: owner._id, name: owner.name, phoneNumber: owner.phoneNumber, role: owner.role },
        accessToken
      }
    });
  } catch (error) {
    next(new ApiError(error.message, 401));
  }
};

const logout = async (req, res, next) => {
  try {
    res.clearCookie('refreshToken', { httpOnly: true, sameSite: 'strict', secure: config.nodeEnv === 'production' });
    res.json({ status: 'success', message: 'Logged out successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = { login, refreshToken, logout };
