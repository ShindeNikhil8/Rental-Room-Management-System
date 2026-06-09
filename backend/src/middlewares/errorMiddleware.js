const errorHandler = (err, req, res, next) => {
  console.error(err);
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    status: 'error',
    message: err.message || 'Internal server error'
  });
};

const notFoundHandler = (req, res) => {
  res.status(404).json({ status: 'fail', message: 'Resource not found' });
};

module.exports = { errorHandler, notFoundHandler };
