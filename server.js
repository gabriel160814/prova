const express = require('express');
const sequelize = require('./db');
const tutorRoutes = require('./routes/tutorRoutes');
const animalRoutes = require('./routes/animalRoutes');
const consultaRoutes = require('./routes/consultaRoutes');

const app = express();
app.use(express.json());

// Rotas
app.use('/tutores', tutorRoutes);
app.use('/animais', animalRoutes);
app.use('/consultas', consultaRoutes);

const PORT = process.env.PORT || 3000;

sequelize.sync({ force: false }).then(() => {
    console.log('Banco de dados sincronizado!');
    app.listen(PORT, () => console.log(`Servidor rodando na porta http://localhost:${PORT}`));
}).catch(err => {
    console.error('Erro ao conectar ao banco:', err);
});