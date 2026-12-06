const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const { HTTP_STATUS } = require('../constants/httpStatus');

const getProfile = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'User not found');
  }
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    addresses: user.addresses,
    createdAt: user.createdAt,
  };
};

const updateProfile = async (userId, data) => {
  const allowedUpdates = {};
  if (data.name !== undefined) allowedUpdates.name = data.name;
  if (data.addresses !== undefined) allowedUpdates.addresses = data.addresses;

  const user = await User.findByIdAndUpdate(userId, allowedUpdates, {
    returnDocument: 'after',
    runValidators: true,
  });

  if (!user) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'User not found');
  }

  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    addresses: user.addresses,
    createdAt: user.createdAt,
  };
};

module.exports = {
  getProfile,
  updateProfile,
};
