const { DataTypes } = require('sequelize');
const sequelize = require('../db');
const Tutor = require('./Tutor');

const Animal = sequelize.define('Animal', {
    nome: { type: DataTypes.STRING, allowNull: false },
    especie: { type: DataTypes.STRING },
    raca: { type: DataTypes.STRING },
    data_nascimento: { type: DataTypes.DATEONLY }
}, { tableName: 'animais', timestamps: false });

Animal.belongsTo(Tutor, { foreignKey: 'tutor_id', as: 'tutor' });
Tutor.hasMany(Animal, { foreignKey: 'tutor_id', as: 'animais' });

module.exports = Animal;