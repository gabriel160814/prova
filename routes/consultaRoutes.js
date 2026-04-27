const express = require('express');
const router = express.Router();
const ConsultaController = require('../controllers/ConsultaController');

router.get('/', ConsultaController.listar);
router.get('/:id', ConsultaController.buscarPorId);
router.post('/', ConsultaController.criar);
router.put('/:id', ConsultaController.atualizar);
router.delete('/:id', ConsultaController.deletar);

module.exports = router;