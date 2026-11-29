module.exports = (err, req, res, next) => {
  if (res.headersSent) return next(err);

  if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError') {
    return res.status(400).json({
      error: 'Dados inválidos.',
      details: err.errors?.map(e => e.message)
    });
  }

  if (err.name === 'SequelizeForeignKeyConstraintError') {
    return res.status(400).json({
      error: 'Referência inválida: categoria ou produto não encontrado.'
    });
  }

  if (err.name === 'SequelizeDatabaseError') {
    return res.status(400).json({
      error: 'Não foi possível processar os dados enviados.'
    });
  }

  const status = Number(err.status) || 500;

  if (status >= 500) console.error(err.stack || err);

  return res.status(status).json({
    error: status === 500 ? 'Erro interno do servidor.' : (err.message || 'Requisição inválida.')
  });
};
