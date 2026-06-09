const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Owner = require('../models/Owner');
const Tenant = require('../models/Tenant');
const RefreshToken = require('../models/RefreshToken');
const config = require('../config');

const verifyPassword = async (password, hash) => {
  return bcrypt.compare(password, hash);
};

const createToken = (payload, secret, expiresIn) => {
  return jwt.sign(payload, secret, { expiresIn });
};

const findUserByPhone = async (phoneNumber) => {
  const owner = await Owner.findOne({ phoneNumber }).select('+passwordHash');
  if (owner) {
    return { user: owner, type: 'owner' };
  }
  const tenant = await Tenant.findOne({ phoneNumber }).select('+passwordHash');
  if (tenant) {
    return { user: tenant, type: 'tenant' };
  }
  return null;
};

const generateJwtTokens = async (user, userType, ipAddress) => {
  const payload = { sub: user._id.toString(), role: userType };
  const accessToken = createToken(payload, config.jwtSecret, config.jwtExpiresIn);
  const refreshTokenValue = createToken(payload, config.refreshTokenSecret, config.refreshTokenExpiresIn);

  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7);
  const refreshToken = new RefreshToken({
    token: refreshTokenValue,
    userId: user._id,
    userType,
    expiresAt,
    createdByIp: ipAddress
  });
  await refreshToken.save();

  return { accessToken, refreshToken: refreshTokenValue };
};

const loginUser = async ({ phoneNumber, password }, ipAddress) => {
  const userRecord = await findUserByPhone(phoneNumber);
  if (!userRecord) {
    throw new Error('Invalid credentials');
  }
  const { user, type } = userRecord;
  const validPassword = await verifyPassword(password, user.passwordHash);
  if (!validPassword) {
    throw new Error('Invalid credentials');
  }
  if (user.status !== 'active') {
    throw new Error(`${type.charAt(0).toUpperCase() + type.slice(1)} account is inactive`);
  }

  const tokens = await generateJwtTokens(user, type, ipAddress);
  if (type === 'owner') {
    user.lastLoginAt = new Date();
    await user.save();
  }

  return { user, type, ...tokens };
};

const refreshAuthToken = async (token, ipAddress) => {
  const storedToken = await RefreshToken.findOne({ token });
  if (!storedToken || storedToken.revoked) {
    throw new Error('Invalid refresh token');
  }
  if (storedToken.expiresAt < new Date()) {
    throw new Error('Refresh token expired');
  }

  const user = storedToken.userType === 'owner'
    ? await Owner.findById(storedToken.userId).select('-passwordHash')
    : await Tenant.findById(storedToken.userId).select('-passwordHash');

  if (!user || user.status !== 'active') {
    throw new Error('Account not found or inactive');
  }

  storedToken.revoked = true;
  storedToken.revokedByIp = ipAddress;
  await storedToken.save();

  const tokens = await generateJwtTokens(user, storedToken.userType, ipAddress);
  storedToken.replacedByToken = tokens.refreshToken;
  await storedToken.save();

  return { user, ...tokens };
};

module.exports = { loginUser, refreshAuthToken };
