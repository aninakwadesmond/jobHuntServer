class ApiError extends Error {
  constructor(message, statusCode) {
    console.log('message', message, statusCode);
    super(message);

    this.statusCode = statusCode;
    this.status = `${statusCode.toString().startsWith('4') ? 'fail' : 'error'}`;

    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

function ErrorResponse(message, statusCode) {
  return new ApiError(message, statusCode);
}

module.exports = { ApiError, ErrorResponse };
