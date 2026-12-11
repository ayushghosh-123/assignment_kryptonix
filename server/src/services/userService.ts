import User from '../models/User.js';
import ApiError from '../utils/ApiError.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';
import type { UpdateProfileInput } from '../validators/userValidator.js';

const getProfile = async (userId: string) => {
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

const updateProfile = async (userId: string, data: UpdateProfileInput) => {
  const allowedUpdates: Partial<UpdateProfileInput> = {};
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

export {
  getProfile,
  updateProfile,
};
