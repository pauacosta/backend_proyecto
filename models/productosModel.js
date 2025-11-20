const db = require('./../db/database');

const ProductosModel = {
  listar(cb) {
    db.all("SELECT * FROM productos ORDER BY id", [], (err, rows) => cb(err, rows));
  },

  obtenerPorId(id, cb) {
    db.get("SELECT * FROM productos WHERE id = ?", [id], (err, row) => cb(err, row));
  },

  crear(nombre, descripcion, precio, stock, cb) {
    // Validaciones básicas antes de insertar
    if (precio < 0) return cb({ message: "Precio negativo" });
    if (stock < 0) return cb({ message: "Stock negativo" });

    db.run(
      "INSERT INTO productos (nombre, descripcion, precio, stock) VALUES (?, ?, ?, ?)",
      [nombre, descripcion, precio, stock],
      function (err) {
        cb(err, { id: this.lastID });
      }
    );
  },

  actualizar(id, nombre, descripcion, precio, stock, cb) {
    if (precio < 0) return cb({ message: "Precio negativo" });
    
    if (stock < 0) return cb({ message: "Stock negativo" });

    db.run(
      "UPDATE productos SET nombre = ?, descripcion = ?, precio = ?, stock = ? WHERE id = ?",
      [nombre, descripcion, precio, stock, id],
      function (err) {
        cb(err, { cambios: this.changes });
      }
    );
  },

  eliminar(id, cb) {
    db.run("DELETE FROM productos WHERE id = ?", [id], function (err) {
      cb(err, { cambios: this.changes });
    });
  }
};

module.exports = ProductosModel;
