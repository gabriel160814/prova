const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Tutor = sequelize.define('Tutor', {
    nome: { type: DataTypes.STRING, allowNull: false },
    telefone: { type: DataTypes.STRING },
    email: { type: DataTypes.STRING }
}, { tableName: 'tutores', timestamps: false });

module.exports = Tutor;