import type { NextFunction, Request, Response } from 'express';
import { HTTP_STATUS } from '../constants/httpStatus.js';
import * as userService from '../services/userService.js';

const getProfile = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const user = await userService.getProfile(req.user!.id);
    res.status(HTTP_STATUS.OK).json({ success: true, user });
  } catch (error) {
    next(error);
  }
};

const updateProfile = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const user = await userService.updateProfile(req.user!.id, req.body);
    res.status(HTTP_STATUS.OK).json({ success: true, user });
  } catch (error) {
    next(error);
  }
};

export {
  getProfile,
  updateProfile,
};
