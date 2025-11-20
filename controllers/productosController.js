const Productos = require('../models/productosModel');

// Listar todos
exports.listar = (req, res) => {
  Productos.listar((err, rows) => {
    if (err) return res.status(500).json({ error: "Error al listar productos" });
    res.json(rows);
  });
};

// Obtener uno por ID
exports.obtener = (req, res) => {
  const id = req.params.id;
  Productos.obtenerPorId(id, (err, row) => {
    if (err) return res.status(500).json({ error: "Error al obtener producto" });
    if (!row) return res.status(404).json({ error: "Producto no encontrado" });
    res.json(row);
  });
};

// Crear producto
exports.crear = (req, res) => {
  const { nombre, descripcion, precio, stock } = req.body;
  if (!nombre || nombre.trim() === '') return res.status(400).json({ error: "El nombre es obligatorio" });

  const precioNum = parseFloat(precio);
  const stockNum = parseInt(stock);

  Productos.crear(nombre.trim(), descripcion || '', precioNum, stockNum, (err, info) => {
    if (err) {
      if (err.message === "Precio negativo") return res.status(400).json({ error: "El precio no puede ser negativo" });
      if (err.message === "Stock negativo") return res.status(400).json({ error: "El stock no puede ser negativo" });
      return res.status(500).json({ error: "Error al crear producto" });
    }
    res.status(201).json({ message: "Producto creado", id: info.id });
  });
};

// Actualizar producto
exports.actualizar = (req, res) => {
  const id = req.params.id;
  const { nombre, descripcion, precio, stock } = req.body;
  if (!nombre || nombre.trim() === '') return res.status(400).json({ error: "El nombre es obligatorio" });

  const precioNum = parseFloat(precio);
  const stockNum = parseInt(stock);

  Productos.actualizar(id, nombre.trim(), descripcion || '', precioNum, stockNum, (err, info) => {
    if (err) {
      if (err.message === "Precio negativo") return res.status(400).json({ error: "El precio no puede ser negativo" });
      if (err.message === "Stock negativo") return res.status(400).json({ error: "El stock no puede ser negativo" });
      return res.status(500).json({ error: "Error al actualizar producto" });
    }
    if (info.cambios === 0) return res.status(404).json({ error: "Producto no encontrado" });
    res.json({ message: "Producto actualizado" });
  });
};

// Eliminar producto
exports.eliminar = (req, res) => {
  const id = req.params.id;
  Productos.eliminar(id, (err, info) => {
    if (err) return res.status(500).json({ error: "Error al eliminar producto" });
    if (info.cambios === 0) return res.status(404).json({ error: "Producto no encontrado" });
    res.json({ message: "Producto eliminado" });
  });
};
