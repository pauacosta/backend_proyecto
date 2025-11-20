const express = require('express');
const router = express.Router();
const carritoController = require('../controllers/carritoController');
const verificarToken = require('../middlewares/verificarToken');
const verificarPermiso = require('../middlewares/verificarPermiso');

// Ver el carrito del usuario (requiere estar logueado)
router.get('/', verificarToken, carritoController.ver);

// Agregar producto al carrito (requiere permiso "crear_compra")
router.post('/', verificarToken, verificarPermiso('crear_compra'), carritoController.agregar);

// Confirmar compra (requiere permiso "crear_compra")
router.post('/confirmar', verificarToken, verificarPermiso('crear_compra'), carritoController.confirmar);

module.exports = router;