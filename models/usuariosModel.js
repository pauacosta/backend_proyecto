const db = require('../db/database');
const bcrypt = require('bcryptjs');

const UsuariosModel = {
  registrar(nombre, email, password, rol, cb) {
    const hashed = bcrypt.hashSync(password, 10);
    db.run(
      "INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, ?)",
      [nombre, email, hashed, rol || 'usuario'],
      function (err) {
        cb(err, { id: this.lastID });
      }
    );
  },

  login(email, password, cb) {
    db.get("SELECT * FROM usuarios WHERE email = ?", [email], (err, user) => {
      if (err) return cb(err);
      if (!user) return cb({ message: "Usuario no encontrado" });
      const valido = bcrypt.compareSync(password, user.password);
      if (!valido) return cb({ message: "Contraseña incorrecta" });
      cb(null, user);
    });
  },

  listar(cb) {
    db.all("SELECT id, nombre, email, rol FROM usuarios", [], (err, rows) => cb(err, rows));
  },

  asignarPermiso(usuarioId, permisoId, cb) {
    db.run(
      "INSERT INTO usuario_permisos (usuario_id, permiso_id) VALUES (?, ?)",
      [usuarioId, permisoId],
      function (err) {
        cb(err, { id: this.lastID });
      }
    );
  },

  obtenerPermisos(usuarioId, cb) {
    db.all(
      `SELECT p.nombre FROM permisos p
       JOIN usuario_permisos up ON up.permiso_id = p.id
       WHERE up.usuario_id = ?`,
      [usuarioId],
      (err, rows) => cb(err, rows.map(r => r.nombre))
    );
  }
};

module.exports = UsuariosModel;

