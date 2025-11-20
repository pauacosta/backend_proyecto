function verificarPermiso(nombrePermiso) {
  return (req, res, next) => {
    const permisosUsuario = req.user?.permisos || [];

    if (!permisosUsuario.includes(nombrePermiso)) {
      return res.status(403).json({ error: "No tiene permiso para acceder a esta acción" });
    }

    next();
  };
}

module.exports = verificarPermiso;