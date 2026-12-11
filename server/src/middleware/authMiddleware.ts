import type { NextFunction, Request, Response } from 'express';
import type { ZodType } from 'zod';
import * as authService from '../services/authService.js';
import ApiError from '../utils/ApiError.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';

const validate =
  (schema: ZodType) =>
  (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const message = result.error.issues.map((issue) => issue.message).join(', ');
      return next(new ApiError(HTTP_STATUS.BAD_REQUEST, message));
    }
    req.body = result.data;
    return next();
  };

const authenticate = (req: Request, _res: Response, next: NextFunction): void => {
  const token = req.cookies?.token as string | undefined;
  if (!token) {
    return next(new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Authentication required'));
  }

  try {
    const decoded = authService.verifyToken(token);
    req.user = decoded;
    return next();
  } catch {
    return next(new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Invalid or expired token'));
  }
};

const authorizeAdmin = (req: Request, _res: Response, next: NextFunction): void => {
  if (!req.user || req.user.role !== 'admin') {
    return next(new ApiError(HTTP_STATUS.FORBIDDEN, 'Admin access required'));
  }
  return next();
};

export {
  validate,
  authenticate,
  authorizeAdmin,
};
