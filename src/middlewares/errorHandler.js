function errorHandler(err, req, res, next) {
  // Log interno con timestamp (útil para debugging)
  console.error(`[ERROR] ${new Date().toISOString()} - ${err.message}`);

  res.status(500).json({
    success: false,
    error:   err.message || 'Error interno del servidor',
  });
}

module.exports = errorHandler;