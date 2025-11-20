const jwt = require('jsonwebtoken');
const SECRET = "mi_clave_secreta_jwt";

exports.verificarToken = (req, res, next) => {
  const header = req.headers['authorization'];
  if (!header) return res.status(401).json({ error: "Token requerido" });

  const token = header.split(' ')[1];
  if (!token) return res.status(401).json({ error: "Formato de token inválido" });

  jwt.verify(token, SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: "Token inválido o expirado" });
    req.user = user;
    next();
  });
};

exports.permitirSoloAdmin = (req, res, next) => {
  if (req.user.rol !== 'admin') return res.status(403).json({ error: "Solo administradores" });
  next();
};

exports.requierePermiso = (permiso) => {
  return (req, res, next) => {
    if (!req.user.permisos || !req.user.permisos.includes(permiso)) {
      return res.status(403).json({ error: "No tienes permiso para acceder a este módulo" });
    }
    next();
  };
};
