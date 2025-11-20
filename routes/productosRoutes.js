const express = require('express');
const router = express.Router();
const productosController = require('../controllers/productosController');
const { verificarToken, requierePermiso } = require('../middlewares/authMiddleware');

router.get('/', verificarToken, requierePermiso('ver_productos'), productosController.listar);
router.get('/:id', verificarToken, requierePermiso('ver_productos'), productosController.obtener);
router.post('/', verificarToken, requierePermiso('crear_producto'), productosController.crear);
router.put('/:id', verificarToken, requierePermiso('editar_producto'), productosController.actualizar);
router.delete('/:id', verificarToken, requierePermiso('eliminar_producto'), productosController.eliminar);

module.exports = router;
