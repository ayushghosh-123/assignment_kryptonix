import type { NextFunction, Request, Response } from 'express';
import { HTTP_STATUS } from '../constants/httpStatus.js';
import * as cartService from '../services/cartService.js';

const getCart = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const cart = await cartService.getCart(req.user!.id);
    res.status(HTTP_STATUS.OK).json({ success: true, cart });
  } catch (error) {
    next(error);
  }
};

const addToCart = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const cart = await cartService.addItemToCart(req.user!.id, req.body);
    res.status(HTTP_STATUS.OK).json({ success: true, cart });
  } catch (error) {
    next(error);
  }
};

const updateCartItem = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const cart = await cartService.updateItemQuantity(
      req.user!.id,
      String(req.params.productId),
      req.body.quantity
    );
    res.status(HTTP_STATUS.OK).json({ success: true, cart });
  } catch (error) {
    next(error);
  }
};

const removeCartItem = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const cart = await cartService.removeItemFromCart(
      req.user!.id,
      String(req.params.productId)
    );
    res.status(HTTP_STATUS.OK).json({ success: true, cart });
  } catch (error) {
    next(error);
  }
};

const clearCart = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const cart = await cartService.clearCart(req.user!.id);
    res.status(HTTP_STATUS.OK).json({ success: true, cart });
  } catch (error) {
    next(error);
  }
};

export {
  getCart,
  addToCart,
  updateCartItem,
  removeCartItem,
  clearCart,
};
