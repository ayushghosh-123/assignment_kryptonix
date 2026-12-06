const crypto = require('crypto');
const mongoose = require('mongoose');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const Order = require('../models/Order');
const Payment = require('../models/Payment');
const paymentService = require('./paymentService');
const ApiError = require('../utils/ApiError');
const { HTTP_STATUS } = require('../constants/httpStatus');

const verifyRazorpaySignature = (razorpayOrderId, razorpayPaymentId, razorpaySignature) => {
  if (
    typeof razorpayOrderId !== 'string' ||
    typeof razorpayPaymentId !== 'string' ||
    typeof razorpaySignature !== 'string'
  ) {
    return false;
  }
  const secret = process.env.RAZORPAY_KEY_SECRET || 'test_secret_placeholder';
  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(`${razorpayOrderId}|${razorpayPaymentId}`)
    .digest('hex');

  const expectedBuf = Buffer.from(expectedSignature, 'utf8');
  const providedBuf = Buffer.from(razorpaySignature, 'utf8');
  if (expectedBuf.length !== providedBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(expectedBuf, providedBuf);
};

const createCheckoutOrder = async (userId, shippingAddress) => {
  const cart = await Cart.findOne({ user: userId }).populate('items.product');
  if (!cart || !cart.items || cart.items.length === 0) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Cart is empty');
  }

  const orderItems = [];
  let subtotal = 0;

  for (const item of cart.items) {
    const product = item.product;
    if (!product) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'One or more products in cart no longer exist');
    }
    if (product.stock < item.quantity) {
      throw new ApiError(
        HTTP_STATUS.BAD_REQUEST,
        `Insufficient stock for ${product.name}`
      );
    }

    const lineTotal = product.price * item.quantity;
    subtotal += lineTotal;

    orderItems.push({
      product: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: item.quantity,
    });
  }

  subtotal = Number(subtotal.toFixed(2));
  const totalAmount = subtotal;

  const order = await Order.create({
    customer: userId,
    items: orderItems,
    shippingAddress,
    subtotal,
    totalAmount,
    orderStatus: 'pending',
    paymentStatus: 'pending',
  });

  const razorpayOrder = await paymentService.createTestOrder({
    amount: totalAmount,
    currency: 'INR',
    receipt: `order_${order._id}`,
    notes: { orderId: order._id.toString(), customerId: userId.toString() },
  });

  await Payment.create({
    order: order._id,
    razorpayOrderId: razorpayOrder.id,
    paymentStatus: 'created',
    amount: totalAmount,
    currency: razorpayOrder.currency || 'INR',
  });

  return {
    order,
    razorpayOrder: {
      id: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency || 'INR',
      keyId: process.env.RAZORPAY_KEY_ID || 'rzp_test_placeholder',
    },
  };
};

const verifyAndCompletePayment = async (
  userId,
  { razorpayOrderId, razorpayPaymentId, razorpaySignature }
) => {
  const isValid = verifyRazorpaySignature(
    razorpayOrderId,
    razorpayPaymentId,
    razorpaySignature
  );

  if (!isValid) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Invalid payment signature');
  }

  const payment = await Payment.findOne({ razorpayOrderId });
  if (!payment) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Payment record not found');
  }

  // Idempotency: if already captured, verify ownership before returning existing order
  if (payment.paymentStatus === 'captured') {
    const existingOrder = await Order.findById(payment.order);
    if (
      !existingOrder ||
      !existingOrder.customer ||
      existingOrder.customer.toString() !== userId.toString()
    ) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Order not found');
    }
    return { order: existingOrder, payment, idempotent: true };
  }

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const order = await Order.findById(payment.order).session(session);
    if (!order || order.customer.toString() !== userId.toString()) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Order not found');
    }

    // Safe atomic inventory decrement
    for (const item of order.items) {
      const updatedProduct = await Product.findOneAndUpdate(
        { _id: item.product, stock: { $gte: item.quantity } },
        { $inc: { stock: -item.quantity } },
        { returnDocument: 'after', session }
      );
      if (!updatedProduct) {
        throw new ApiError(
          HTTP_STATUS.BAD_REQUEST,
          `Insufficient stock for ${item.name}`
        );
      }
    }

    payment.razorpayPaymentId = razorpayPaymentId;
    payment.paymentStatus = 'captured';
    payment.verification = {
      signatureVerified: true,
      verifiedAt: new Date(),
      method: 'checkout',
    };
    await payment.save({ session });

    order.paymentStatus = 'paid';
    order.orderStatus = 'confirmed';
    await order.save({ session });

    // Clear cart only after verified payment success
    await Cart.findOneAndUpdate(
      { user: userId },
      { $set: { items: [] } },
      { session }
    );

    await session.commitTransaction();
    return { order, payment, idempotent: false };
  } catch (error) {
    await session.abortTransaction();
    throw error;
  } finally {
    session.endSession();
  }
};

const markPaymentFailed = async (userId, { razorpayOrderId }) => {
  const payment = await Payment.findOne({ razorpayOrderId });
  if (!payment) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Payment record not found');
  }

  const order = await Order.findById(payment.order);
  if (!order || order.customer.toString() !== userId.toString()) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Order not found');
  }

  if (payment.paymentStatus !== 'captured') {
    payment.paymentStatus = 'failed';
    await payment.save();

    order.paymentStatus = 'failed';
    await order.save();
  }

  return { order, payment };
};

const VALID_STATUS_TRANSITIONS = {
  pending: ['confirmed', 'cancelled'],
  confirmed: ['shipped', 'cancelled'],
  shipped: ['delivered'],
  delivered: [],
  cancelled: [],
};

const ALLOWED_ORDER_STATUSES = new Set([
  'pending',
  'confirmed',
  'shipped',
  'delivered',
  'cancelled',
]);
const ALLOWED_PAYMENT_STATUSES = new Set([
  'pending',
  'paid',
  'failed',
  'refunded',
]);

const getMyOrders = async (userId, { page = 1, limit = 10, status } = {}) => {
  const query = { customer: userId };
  if (typeof status === 'string' && ALLOWED_ORDER_STATUSES.has(status)) {
    query.orderStatus = status;
  }

  const pageNumber = Math.max(1, Number(page) || 1);
  const limitNumber = Math.min(100, Math.max(1, Number(limit) || 10));
  const skip = (pageNumber - 1) * limitNumber;

  const [orders, total] = await Promise.all([
    Order.find(query).sort('-createdAt').skip(skip).limit(limitNumber),
    Order.countDocuments(query),
  ]);

  return {
    orders,
    pagination: {
      total,
      page: pageNumber,
      limit: limitNumber,
      totalPages: Math.ceil(total / limitNumber),
    },
  };
};

const getOrderByIdForUser = async (userId, orderId) => {
  const order = await Order.findById(orderId);
  if (!order) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Order not found');
  }
  if (order.customer.toString() !== userId.toString()) {
    throw new ApiError(HTTP_STATUS.FORBIDDEN, 'Access denied to this order');
  }
  const payment = await Payment.findOne({ order: order._id });
  return { order, payment };
};

const listAllOrdersForAdmin = async ({ page = 1, limit = 10, status, paymentStatus } = {}) => {
  const query = {};
  if (typeof status === 'string' && ALLOWED_ORDER_STATUSES.has(status)) {
    query.orderStatus = status;
  }
  if (typeof paymentStatus === 'string' && ALLOWED_PAYMENT_STATUSES.has(paymentStatus)) {
    query.paymentStatus = paymentStatus;
  }

  const pageNumber = Math.max(1, Number(page) || 1);
  const limitNumber = Math.min(100, Math.max(1, Number(limit) || 10));
  const skip = (pageNumber - 1) * limitNumber;

  const [orders, total] = await Promise.all([
    Order.find(query).populate('customer', 'name email').sort('-createdAt').skip(skip).limit(limitNumber),
    Order.countDocuments(query),
  ]);

  return {
    orders,
    pagination: {
      total,
      page: pageNumber,
      limit: limitNumber,
      totalPages: Math.ceil(total / limitNumber),
    },
  };
};

const updateOrderStatusForAdmin = async (orderId, nextStatus) => {
  const order = await Order.findById(orderId);
  if (!order) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Order not found');
  }

  const allowedNext = VALID_STATUS_TRANSITIONS[order.orderStatus] || [];
  if (!allowedNext.includes(nextStatus)) {
    throw new ApiError(
      HTTP_STATUS.BAD_REQUEST,
      `Invalid status transition from ${order.orderStatus} to ${nextStatus}`
    );
  }

  order.orderStatus = nextStatus;
  await order.save();
  return order;
};

const getAdminDashboardStats = async () => {
  const [totalOrders, totalProducts, pendingOrders, paidOrders] = await Promise.all([
    Order.countDocuments({}),
    Product.countDocuments({}),
    Order.countDocuments({ orderStatus: 'pending' }),
    Order.find({ paymentStatus: 'paid' }),
  ]);

  const totalRevenue = Number(
    (paidOrders || []).reduce((sum, o) => sum + (o.totalAmount || 0), 0).toFixed(2)
  );

  return {
    totalOrders,
    totalProducts,
    pendingOrders,
    totalRevenue,
  };
};

module.exports = {
  verifyRazorpaySignature,
  createCheckoutOrder,
  verifyAndCompletePayment,
  markPaymentFailed,
  getMyOrders,
  getOrderByIdForUser,
  listAllOrdersForAdmin,
  updateOrderStatusForAdmin,
  getAdminDashboardStats,
};
