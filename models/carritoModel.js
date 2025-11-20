const db = require('../db/database');

const CarritoModel = {
  agregar(usuario_id, producto_id, cantidad, cb) {
    db.get("SELECT stock, precio FROM productos WHERE id = ?", [producto_id], (err, producto) => {
      if (err) return cb(err);
      if (!producto) return cb({ message: "Producto no encontrado" });
      if (cantidad > producto.stock) return cb({ message: "Stock insuficiente" });

      db.run(
        `INSERT INTO detalle_compra (compra_id, producto_id, cantidad, precio_unitario)
         VALUES (NULL, ?, ?, ?)`,
        [producto_id, cantidad, producto.precio],
        cb
      );
    });
  },

  ver(usuario_id, cb) {
    db.all(`
      SELECT p.nombre, dc.cantidad, dc.precio_unitario
      FROM detalle_compra dc
      JOIN productos p ON p.id = dc.producto_id
    `, [], cb);
  },

  confirmar(usuario_id, cb) {
    db.run("INSERT INTO compras (usuario_id) VALUES (?)", [usuario_id], function (err) {
      if (err) return cb(err);
      cb(null, { compra_id: this.lastID });
    });
  }
};

module.exports = CarritoModel;