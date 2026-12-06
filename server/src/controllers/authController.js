const authService = require('../services/authService');
const env = require('../config/env');
const { HTTP_STATUS } = require('../constants/httpStatus');

const getCookieOptions = () => ({
  httpOnly: true,
  secure: env.nodeEnv === 'production',
  sameSite: 'strict',
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
});

const register = async (req, res, next) => {
  try {
    const { user, token } = await authService.registerCustomer(req.body);
    res.cookie('token', token, getCookieOptions());
    res.status(HTTP_STATUS.CREATED).json({
      success: true,
      user,
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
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

const logout = (req, res) => {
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

const me = async (req, res, next) => {
  try {
    const user = await authService.getCurrentUser(req.user.id);
    res.status(HTTP_STATUS.OK).json({
      success: true,
      user,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  logout,
  me,
};
