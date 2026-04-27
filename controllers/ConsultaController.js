const Consulta = require('../models/Consulta');

module.exports = {
    async listar(req, res) {
        const consultas = await Consulta.findAll({ include: 'animal' });
        res.json(consultas);
    },
    async buscarPorId(req, res) {
        const consulta = await Consulta.findByPk(req.params.id, { include: 'animal' });
        if (!consulta) return res.status(404).json({ error: 'Consulta não encontrada' });
        res.json(consulta);
    },
    async criar(req, res) {
        const novo = await Consulta.create(req.body);
        res.status(201).json(novo);
    },
    async atualizar(req, res) {
        const consulta = await Consulta.findByPk(req.params.id);
        if (!consulta) return res.status(404).json({ error: 'Consulta não encontrada' });
        await consulta.update(req.body);
        res.json(consulta);
    },
    async deletar(req, res) {
        const consulta = await Consulta.findByPk(req.params.id);
        if (!consulta) return res.status(404).json({ error: 'Consulta não encontrada' });
        await consulta.destroy();
        res.status(204).send();
    }
};