const { HTTP_STATUS } = require('../constants/httpStatus');
const orderService = require('../services/orderService');

const checkout = async (req, res, next) => {
  try {
    const result = await orderService.createCheckoutOrder(
      req.user.id,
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

const verifyPayment = async (req, res, next) => {
  try {
    const result = await orderService.verifyAndCompletePayment(
      req.user.id,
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

const failPayment = async (req, res, next) => {
  try {
    const result = await orderService.markPaymentFailed(
      req.user.id,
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

const getMyOrders = async (req, res, next) => {
  try {
    const result = await orderService.getMyOrders(req.user.id, req.query);
    res.status(HTTP_STATUS.OK).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

const getOrderById = async (req, res, next) => {
  try {
    const result = await orderService.getOrderByIdForUser(req.user.id, req.params.id);
    res.status(HTTP_STATUS.OK).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

const getAllOrdersAdmin = async (req, res, next) => {
  try {
    const result = await orderService.listAllOrdersForAdmin(req.query);
    res.status(HTTP_STATUS.OK).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

const updateOrderStatusAdmin = async (req, res, next) => {
  try {
    const order = await orderService.updateOrderStatusForAdmin(
      req.params.id,
      req.body.orderStatus
    );
    res.status(HTTP_STATUS.OK).json({ success: true, order });
  } catch (error) {
    next(error);
  }
};

const getAdminDashboard = async (req, res, next) => {
  try {
    const stats = await orderService.getAdminDashboardStats();
    res.status(HTTP_STATUS.OK).json({ success: true, stats });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  checkout,
  verifyPayment,
  failPayment,
  getMyOrders,
  getOrderById,
  getAllOrdersAdmin,
  updateOrderStatusAdmin,
  getAdminDashboard,
};
