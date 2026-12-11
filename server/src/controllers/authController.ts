import type { CookieOptions, NextFunction, Request, Response } from 'express';
import * as authService from '../services/authService.js';
import env from '../config/env.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';

const getCookieOptions = (): CookieOptions => ({
  httpOnly: true,
  secure: env.nodeEnv === 'production',
  sameSite: 'strict',
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
});

const register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;
    const bearerToken =
      typeof authHeader === 'string' && authHeader.startsWith('Bearer ')
        ? authHeader.slice(7).trim()
        : undefined;
    const requesterToken = (req.cookies?.token as string | undefined) || bearerToken;

    const { user, token } = await authService.registerCustomer({
      ...req.body,
      requesterToken,
    });
    res.cookie('token', token, getCookieOptions());
    res.status(HTTP_STATUS.CREATED).json({
      success: true,
      user,
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { user, token } = await authService.loginCustomer(req.body);
    res.cookie('token', token, getCookieOptions());
    res.status(HTTP_STATUS.OK).json({
      success: true,
      user,
    });
  } catch (error) {
    next(error);
  }
};

const logout = (_req: Request, res: Response): void => {
  res.clearCookie('token', {
    httpOnly: true,
    secure: env.nodeEnv === 'production',
    sameSite: 'strict',
  });
  res.status(HTTP_STATUS.OK).json({
    success: true,
    message: 'Logged out successfully',
  });
};

const me = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const user = await authService.getCurrentUser(req.user!.id);
    res.status(HTTP_STATUS.OK).json({
      success: true,
      user,
    });
  } catch (error) {
    next(error);
  }
};

export {
  register,
  login,
  logout,
  me,
};
