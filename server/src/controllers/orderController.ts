import type { NextFunction, Request, Response } from 'express';
import { HTTP_STATUS } from '../constants/httpStatus.js';
import * as orderService from '../services/orderService.js';

const checkout = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const result = await orderService.createCheckoutOrder(
      req.user!.id,
      req.body.shippingAddress
    );
    res.status(HTTP_STATUS.CREATED).json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(error);
  }
};

const verifyPayment = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const result = await orderService.verifyAndCompletePayment(
      req.user!.id,
      req.body
    );
    res.status(HTTP_STATUS.OK).json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(error);
  }
};

const failPayment = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const result = await orderService.markPaymentFailed(
      req.user!.id,
      req.body
    );
    res.status(HTTP_STATUS.OK).json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(error);
  }
};

const getMyOrders = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const result = await orderService.getMyOrders(req.user!.id, req.query);
    res.status(HTTP_STATUS.OK).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

const getOrderById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const result = await orderService.getOrderByIdForUser(req.user!.id, String(req.params.id));
    res.status(HTTP_STATUS.OK).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

const getAllOrdersAdmin = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const result = await orderService.listAllOrdersForAdmin(req.query);
    res.status(HTTP_STATUS.OK).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

const updateOrderStatusAdmin = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const order = await orderService.updateOrderStatusForAdmin(
      String(req.params.id),
      req.body.orderStatus
    );
    res.status(HTTP_STATUS.OK).json({ success: true, order });
  } catch (error) {
    next(error);
  }
};

const getAdminDashboard = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const stats = await orderService.getAdminDashboardStats();
    res.status(HTTP_STATUS.OK).json({ success: true, stats });
  } catch (error) {
    next(error);
  }
};

export {
  checkout,
  verifyPayment,
  failPayment,
  getMyOrders,
  getOrderById,
  getAllOrdersAdmin,
  updateOrderStatusAdmin,
  getAdminDashboard,
};
