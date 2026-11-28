module.exports = (err, req, res, next) => {
  console.error('ERRO REAL:', err);

  if (res.headersSent) return next(err);

  return res.status(500).json({
    error: 'Diagnóstico temporário',
    message: err.message,
    name: err.name,
    sql: err.sql || null
  });
};
