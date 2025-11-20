const Carrito = require('../models/carritoModel');

exports.agregar = (req, res) => {
  const { producto_id, cantidad } = req.body;
  const usuario_id = req.user.id;

  Carrito.agregar(usuario_id, producto_id, cantidad, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Producto agregado al carrito" });
  });
};

exports.ver = (req, res) => {
  const usuario_id = req.user.id;
  Carrito.ver(usuario_id, (err, items) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(items);
  });
};

exports.confirmar = (req, res) => {
  const usuario_id = req.user.id;
  Carrito.confirmar(usuario_id, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Compra confirmada", ...result });
  });
};