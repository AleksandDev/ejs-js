// models/User.js
// A tabela de usuarios e IDENTICA a do projeto de sessao.
// Isso e proposital: a diferenca entre os dois exemplos NAO esta
// em como guardamos o usuario, e sim em como o servidor "lembra"
// que ele esta logado depois do login.

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nome: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true,
    },
  },
  senha: {
    type: DataTypes.STRING,
    allowNull: false,
  },
}, {
  tableName: 'usuarios',
  timestamps: true,
});

module.exports = User;
