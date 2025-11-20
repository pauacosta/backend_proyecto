const Usuarios = require('../models/usuariosModel');
const jwt = require('jsonwebtoken');
const SECRET = "mi_clave_secreta_jwt";

// REGISTRO
exports.registrar = (req, res) => {
  const { nombre, email, password, rol } = req.body;
  if (!nombre || !email || !password)
    return res.status(400).json({ error: "Campos obligatorios" });

  Usuarios.registrar(nombre.trim(), email.trim(), password.trim(), rol, (err, info) => {
    if (err) {
      if (err.message && err.message.includes('UNIQUE'))
        return res.status(409).json({ error: "El email ya existe" });
      return res.status(500).json({ error: "Error al registrar usuario" });
    }
    res.status(201).json({ message: "Usuario creado", id: info.id });
  });
};

// LOGIN
exports.login = (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ error: "Email y contraseña obligatorios" });

  Usuarios.login(email.trim(), password.trim(), (err, user) => {
    if (err) {
      if (err.message === "Usuario no encontrado" || err.message === "Contraseña incorrecta")
        return res.status(401).json({ error: err.message });
      return res.status(500).json({ error: "Error en login" });
    }

    Usuarios.obtenerPermisos(user.id, (err2, permisos) => {
      if (err2) return res.status(500).json({ error: "Error al obtener permisos" });

      const token = jwt.sign(
        { id: user.id, nombre: user.nombre, rol: user.rol, permisos },
        SECRET,
        { expiresIn: "2h" }
      );

      res.json({ message: "Login exitoso", token });
    });
  });
};

// LISTAR
exports.listar = (req, res) => {
  Usuarios.listar((err, rows) => {
    if (err) return res.status(500).json({ error: "Error al listar usuarios" });
    res.json(rows);
  });
};

// ASIGNAR PERMISO
exports.asignarPermiso = (req, res) => {
  const { usuario_id, permiso_id } = req.body;
  if (!usuario_id || !permiso_id)
    return res.status(400).json({ error: "usuario_id y permiso_id obligatorios" });

  Usuarios.asignarPermiso(usuario_id, permiso_id, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Permiso asignado correctamente" });
  });
};