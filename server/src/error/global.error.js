function errorHandler(err, req, res, next) {
  let statusCode = err?.statusCode || 500;
  let message = err.message || 'Something went wrong !';

  let status = err.status || 'error';

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    return res.status(statusCode).json({
      success: false,
      status,
      message,
      stack: err.stack,
      err,
    });
  }

  if (!err.isOperational) {
    statusCode = 500;
    message = 'Something went wrong';
  }

  return res.status(statusCode).json({ success: false, message });
}

module.exports = { errorHandler };
