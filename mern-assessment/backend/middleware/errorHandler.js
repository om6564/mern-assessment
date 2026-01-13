const notFound = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found",
    timestamp: new Date().toISOString()
  });
};

const errorHandler = (err, req, res, next) => {
  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error",
    timestamp: new Date().toISOString()
  });
};

module.exports = { notFound, errorHandler };
