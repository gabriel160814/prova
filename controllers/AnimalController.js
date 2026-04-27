const Animal = require('../models/Animal');

module.exports = {
    async listar(req, res) {
        const animais = await Animal.findAll({ include: 'tutor' });
        res.json(animais);
    },
    async buscarPorId(req, res) {
        const animal = await Animal.findByPk(req.params.id, { include: 'tutor' });
        if (!animal) return res.status(404).json({ error: 'Animal não encontrado' });
        res.json(animal);
    },
    async criar(req, res) {
        const novo = await Animal.create(req.body);
        res.status(201).json(novo);
    },
    async atualizar(req, res) {
        const animal = await Animal.findByPk(req.params.id);
        if (!animal) return res.status(404).json({ error: 'Animal não encontrado' });
        await animal.update(req.body);
        res.json(animal);
    },
    async deletar(req, res) {
        const animal = await Animal.findByPk(req.params.id);
        if (!animal) return res.status(404).json({ error: 'Animal não encontrado' });
        await animal.destroy();
        res.status(204).send();
    }
};