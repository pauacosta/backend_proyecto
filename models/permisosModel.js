const db = require('./../db/database');

const PermisosModel = {
  listar(cb) {
    db.all("SELECT * FROM permisos ORDER BY id", [], (err, rows) => cb(err, rows));
  },

  obtenerPorId(id, cb) {
    db.get("SELECT * FROM permisos WHERE id = ?", [id], (err, row) => cb(err, row));
  },

  crear(nombre, cb) {
    db.run("INSERT INTO permisos (nombre) VALUES (?)", [nombre], function(err) {
      cb(err, { id: this.lastID });
    });
  },

  actualizar(id, nombre, cb) {
    db.run("UPDATE permisos SET nombre = ? WHERE id = ?", [nombre, id], function(err) {
      cb(err, { cambios: this.changes });
    });
  },

  eliminar(id, cb) {
    db.run("DELETE FROM permisos WHERE id = ?", [id], function(err) {
      cb(err, { cambios: this.changes });
    });
  }
};

module.exports = PermisosModel;
