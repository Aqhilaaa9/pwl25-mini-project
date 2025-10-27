// middleware/errorHandler.js
module.exports = (err, req, res, next) => {
    console.error(err);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: err.message
    });
  };
  