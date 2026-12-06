const { HTTP_STATUS } = require('../constants/httpStatus');
const env = require('../config/env');

const errorHandler = (err, req, res, next) => {
  if (err.type === 'entity.too.large') {
    return res.status(HTTP_STATUS.PAYLOAD_TOO_LARGE).json({
      success: false,
      message: 'Request payload too large',
    });
  }

  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(HTTP_STATUS.BAD_REQUEST).json({
      success: false,
      message: 'Malformed JSON payload',
    });
  }

  if (err.name === 'CastError') {
    return res.status(HTTP_STATUS.BAD_REQUEST).json({
      success: false,
      message: 'Invalid resource ID format',
    });
  }

  if (err.name === 'MulterError') {
    return res.status(HTTP_STATUS.BAD_REQUEST).json({
      success: false,
      message: err.code === 'LIMIT_FILE_SIZE' ? 'Uploaded file exceeds size limit' : err.message,
    });
  }

  const statusCode = err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR;
  const isUnexpectedServerError = statusCode >= 500 && env.nodeEnv === 'production';

  return res.status(statusCode).json({
    success: false,
    message: isUnexpectedServerError ? 'Internal Server Error' : err.message || 'Internal Server Error',
  });
};

module.exports = errorHandler;
