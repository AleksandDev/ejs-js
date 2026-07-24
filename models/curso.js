const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Curso = sequelize.define('Curso', {
    ID: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    DESCRICAO: {
        type: DataTypes.STRING,
        allowNull: false
    },
    CARGA_HORARIA: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    ANO_LANCAMENTO: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    tableName: 'curso',
    timestamps: false // A tabela original não possui createdAt e updatedAt
});

module.exports = Curso;
