import type { NextFunction, Request, Response } from 'express';
import { HTTP_STATUS } from '../constants/httpStatus.js';
import * as paymentService from '../services/paymentService.js';

const createOrder = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { amount, currency, receipt, notes } = req.body;
    const order = await paymentService.createTestOrder({
      amount,
      currency,
      receipt,
      notes,
    });

    res.status(HTTP_STATUS.CREATED).json({
      success: true,
      order,
    });
  } catch (error) {
    next(error);
  }
};

const handleWebhook = (req: Request, res: Response): Response => {
  try {
    const signature = req.headers['x-razorpay-signature'];
    if (typeof signature !== 'string' || !signature.trim()) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({
        success: false,
        message: 'Missing webhook signature',
      });
    }

    const rawBody = req.rawBody
      ? req.rawBody.toString('utf8')
      : Buffer.isBuffer(req.body)
      ? req.body.toString('utf8')
      : JSON.stringify(req.body);

    const isValid = paymentService.verifyWebhookSignature(rawBody, signature);

    if (!isValid) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({
        success: false,
        message: 'Invalid webhook signature',
      });
    }

    const event = JSON.parse(rawBody) as {
      event?: string;
      payload?: { payment?: { entity?: { id?: string } }; order?: { entity?: { id?: string } } };
    };
    console.log(`Verified Razorpay webhook event: ${event.event}`);

    switch (event.event) {
      case 'payment.captured':
        console.log(`Payment captured: ${event.payload?.payment?.entity?.id}`);
        break;
      case 'order.paid':
        console.log(`Order paid: ${event.payload?.order?.entity?.id}`);
        break;
      default:
        console.log(`Unhandled Razorpay event: ${event.event}`);
    }

    return res.status(HTTP_STATUS.OK).json({ status: 'ok' });
  } catch {
    return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: 'Webhook processing error',
    });
  }
};

export {
  createOrder,
  handleWebhook,
};
