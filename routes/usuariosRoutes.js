const express = require('express');
const router = express.Router();
const usuariosController = require('../controllers/usuariosController');

router.post('/registrar', usuariosController.registrar);
router.post('/login', usuariosController.login);
router.get('/', usuariosController.listar);
router.post('/asignar-permiso', usuariosController.asignarPermiso);

module.exports = router;

