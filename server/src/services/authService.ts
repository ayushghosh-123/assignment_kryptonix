import crypto from 'crypto';
import jwt, { type SignOptions } from 'jsonwebtoken';
import User from '../models/User.js';
import ApiError from '../utils/ApiError.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';
import type { AuthTokenPayload } from '../types/express.js';

const JWT_SECRET =
  process.env.JWT_SECRET ||
  (process.env.NODE_ENV === 'production'
    ? (() => {
        throw new Error('JWT_SECRET environment variable must be set in production');
      })()
    : 'dev_jwt_secret_change_in_production');
const JWT_EXPIRES_IN = (process.env.JWT_EXPIRES_IN || '7d') as SignOptions['expiresIn'];

interface UserDocLike {
  _id: { toString(): string };
  name: string;
  email: string;
  role: 'customer' | 'admin';
  addresses: unknown[];
  createdAt?: Date;
  comparePassword?: (candidatePassword: string) => Promise<boolean>;
}

export interface SanitizedUser {
  id: unknown;
  name: string;
  email: string;
  role: 'customer' | 'admin';
  addresses: unknown[];
  createdAt?: Date;
}

const generateToken = (user: Pick<UserDocLike, '_id' | 'role'>): string => {
  return jwt.sign(
    { id: user._id.toString(), role: user.role },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN, algorithm: 'HS256' }
  );
};

const verifyToken = (token: string): AuthTokenPayload => {
  if (typeof token !== 'string' || !token.trim()) {
    throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Invalid token');
  }
  const decoded = jwt.verify(token, JWT_SECRET, { algorithms: ['HS256'] }) as AuthTokenPayload;
  if (!decoded || !decoded.id || !decoded.role) {
    throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Invalid token payload');
  }
  return decoded;
};

const sanitizeUser = (user: UserDocLike): SanitizedUser => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  addresses: user.addresses,
  createdAt: user.createdAt,
});

const hasValidAdminAuthorization = ({
  adminAuthCode,
  requesterToken,
}: {
  adminAuthCode?: string;
  requesterToken?: string;
}): boolean => {
  if (requesterToken) {
    try {
      const decoded = verifyToken(requesterToken);
      if (decoded.role === 'admin') {
        return true;
      }
    } catch {
      // Fall through to adminAuthCode check
    }
  }

  const configuredKey = process.env.ADMIN_REGISTRATION_KEY;
  if (configuredKey && typeof adminAuthCode === 'string' && adminAuthCode.length > 0) {
    const expectedBuf = Buffer.from(configuredKey, 'utf8');
    const providedBuf = Buffer.from(adminAuthCode, 'utf8');
    if (
      expectedBuf.length === providedBuf.length &&
      crypto.timingSafeEqual(expectedBuf, providedBuf)
    ) {
      return true;
    }
  }

  return false;
};

const registerCustomer = async ({
  name,
  email,
  password,
  role = 'customer',
  adminAuthCode,
  requesterToken,
}: {
  name: string;
  email: string;
  password: string;
  role?: 'customer' | 'admin';
  adminAuthCode?: string;
  requesterToken?: string;
}): Promise<{ user: SanitizedUser; token: string }> => {
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Email is already registered');
  }

  let resolvedRole: 'customer' | 'admin' = 'customer';
  if (role === 'admin') {
    if (!hasValidAdminAuthorization({ adminAuthCode, requesterToken })) {
      throw new ApiError(
        HTTP_STATUS.FORBIDDEN,
        'Admin authorization permission is required to register as admin'
      );
    }
    resolvedRole = 'admin';
  }

  const user = (await User.create({
    name,
    email,
    password,
    role: resolvedRole,
  })) as unknown as UserDocLike;

  const token = generateToken(user);
  return { user: sanitizeUser(user), token };
};

const loginCustomer = async ({
  email,
  password,
}: {
  email: string;
  password: string;
}): Promise<{ user: SanitizedUser; token: string }> => {
  const user = (await User.findOne({ email }).select('+password')) as unknown as UserDocLike | null;
  if (!user || !user.comparePassword) {
    throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Invalid email or password');
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Invalid email or password');
  }

  const token = generateToken(user);
  return { user: sanitizeUser(user), token };
};

const getCurrentUser = async (userId: string): Promise<SanitizedUser> => {
  const user = (await User.findById(userId)) as unknown as UserDocLike | null;
  if (!user) {
    throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'User not found');
  }
  return sanitizeUser(user);
};

export {
  generateToken,
  verifyToken,
  registerCustomer,
  loginCustomer,
  getCurrentUser,
};
