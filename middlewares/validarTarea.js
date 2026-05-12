function validarTarea(req, res, next) {

  const {
    titulo,
    descripcion,
    materia,
    fechaEntrega,
    estado
  } = req.body;

  if (
    !titulo ||
    !descripcion ||
    !materia ||
    !fechaEntrega ||
    !estado
  ) {

    return res.status(400).json({
      error: "Todos los campos son obligatorios"
    });

  }

  next();
}

module.exports = validarTarea;