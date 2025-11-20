const Permisos = require('../models/permisosModel');

exports.listar = (req, res) => {
  Permisos.listar((err, rows) => {
    if (err) return res.status(500).json({ error: "Error de listar permisos" });
    res.json(rows);
  });
};

exports.obtener = (req, res) => {
  const id = req.params.id;
  Permisos.obtenerPorId(id, (err, row) => {
    if (err) return res.status(500).json({ error: "Error de permiso" });
    if (!row) return res.status(404).json({ error: "No se encoentro permiso" });
    res.json(row);
  });
};

exports.crear = (req, res) => {
  const { nombre } = req.body;
  if (!nombre || !nombre.trim()) return res.status(400).json({ error: "El nombre es obligatorio" });

  Permisos.crear(nombre.trim(), (err, info) => {
    if (err) {
      if (err.message && err.message.includes('UNIQUE')) return res.status(409).json({ error: "El nombre del permiso ya existe" });
      return res.status(500).json({ error: "Error al crear permiso" });
    }
    res.status(201).json({ message: "Permiso creado", id: info.id });
  });
};

exports.actualizar = (req, res) => {
  const id = req.params.id;
  const { nombre } = req.body;
  if (!nombre || !nombre.trim()) return res.status(400).json({ error: "El nombre es obligatorio" });

  Permisos.actualizar(id, nombre.trim(), (err, info) => {
    if (err) {
      if (err.message && err.message.includes('UNIQUE')) return res.status(409).json({ error: "El nombre del permiso ya existe" });
      return res.status(500).json({ error: "Error para actualizar permiso" });
    }
    if (info.cambios === 0) return res.status(404).json({ error: "No se encontro permiso" });
    res.json({ message: "Permiso actualizado" });
  });
};

exports.eliminar = (req, res) => {
  const id = req.params.id;
  Permisos.eliminar(id, (err, info) => {
    if (err) return res.status(500).json({ error: "Error para eliminar permiso" });
    if (info.cambios === 0) return res.status(404).json({ error: "No se encontro permiso" });
    res.json({ message: "Permiso eliminado" });
  });
};
