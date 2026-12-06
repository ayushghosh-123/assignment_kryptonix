const authService = require('../services/authService');
const ApiError = require('../utils/ApiError');
const { HTTP_STATUS } = require('../constants/httpStatus');

const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    const message = result.error.issues.map((issue) => issue.message).join(', ');
    return next(new ApiError(HTTP_STATUS.BAD_REQUEST, message));
  }
  req.body = result.data;
  return next();
};

const authenticate = (req, res, next) => {
  const token = req.cookies?.token;
  if (!token) {
    return next(new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Authentication required'));
  }

  try {
    const decoded = authService.verifyToken(token);
    req.user = decoded;
    return next();
  } catch (error) {
    return next(new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Invalid or expired token'));
  }
};

const authorizeAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') {
    return next(new ApiError(HTTP_STATUS.FORBIDDEN, 'Admin access required'));
  }
  return next();
};

module.exports = {
  validate,
  authenticate,
  authorizeAdmin,
};
