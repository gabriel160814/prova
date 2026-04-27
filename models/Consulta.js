const { DataTypes } = require('sequelize');
const sequelize = require('../db');
const Animal = require('./Animal');

const Consulta = sequelize.define('Consulta', {
    data_consulta: { type: DataTypes.DATE, allowNull: false },
    motivo: { type: DataTypes.TEXT },
    diagnostico: { type: DataTypes.TEXT },
    veterinario: { type: DataTypes.STRING }
}, { tableName: 'consultas', timestamps: false });

Consulta.belongsTo(Animal, { foreignKey: 'animal_id', as: 'animal' });
Animal.hasMany(Consulta, { foreignKey: 'animal_id', as: 'consultas' });

module.exports = Consulta;