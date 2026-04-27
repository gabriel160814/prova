const Tutor = require('../models/Tutor');

module.exports = {
    async listar(req, res) {
        const tutores = await Tutor.findAll();
        res.json(tutores);
    },
    async buscarPorId(req, res) {
        const tutor = await Tutor.findByPk(req.params.id);
        if (!tutor) return res.status(404).json({ error: 'Tutor não encontrado' });
        res.json(tutor);
    },
    async criar(req, res) {
        const novo = await Tutor.create(req.body);
        res.status(201).json(novo);
    },
    async atualizar(req, res) {
        const tutor = await Tutor.findByPk(req.params.id);
        if (!tutor) return res.status(404).json({ error: 'Tutor não encontrado' });
        await tutor.update(req.body);
        res.json(tutor);
    },
    async deletar(req, res) {
        const tutor = await Tutor.findByPk(req.params.id);
        if (!tutor) return res.status(404).json({ error: 'Tutor não encontrado' });
        await tutor.destroy();
        res.status(204).send();
    }
};