const express = require('express');
const router = express.Router();
const TutorController = require('../controllers/TutorController');

router.get('/', TutorController.listar);
router.get('/:id', TutorController.buscarPorId);
router.post('/', TutorController.criar);
router.put('/:id', TutorController.atualizar);
router.delete('/:id', TutorController.deletar);

module.exports = router;