const jwt = require('jsonwebtoken');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const { HTTP_STATUS } = require('../constants/httpStatus');

const JWT_SECRET =
  process.env.JWT_SECRET ||
  (process.env.NODE_ENV === 'production'
    ? (() => {
        throw new Error('JWT_SECRET environment variable must be set in production');
      })()
    : 'dev_jwt_secret_change_in_production');
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

const generateToken = (user) => {
  return jwt.sign(
    { id: user._id.toString(), role: user.role },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN, algorithm: 'HS256' }
  );
};

const verifyToken = (token) => {
  if (typeof token !== 'string' || !token.trim()) {
    throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Invalid token');
  }
  const decoded = jwt.verify(token, JWT_SECRET, { algorithms: ['HS256'] });
  if (!decoded || !decoded.id || !decoded.role) {
    throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Invalid token payload');
  }
  return decoded;
};

const sanitizeUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  addresses: user.addresses,
  createdAt: user.createdAt,
});

const registerCustomer = async ({ name, email, password }) => {
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Email is already registered');
  }

  // Always force role to 'customer' — never allow self-registration as admin
  const user = await User.create({
    name,
    email,
    password,
    role: 'customer',
  });

  const token = generateToken(user);
  return { user: sanitizeUser(user), token };
};

const loginCustomer = async ({ email, password }) => {
  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Invalid email or password');
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Invalid email or password');
  }

  const token = generateToken(user);
  return { user: sanitizeUser(user), token };
};

const getCurrentUser = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'User not found');
  }
  return sanitizeUser(user);
};

module.exports = {
  generateToken,
  verifyToken,
  registerCustomer,
  loginCustomer,
  getCurrentUser,
};
