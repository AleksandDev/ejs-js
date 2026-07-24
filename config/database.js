require('dotenv').config();
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('qikbyte', 'root', 'senac', {
    host: 'localhost',
    port: 3307,
    dialect: 'mysql',
    logging: false, // Desativa log de SQL no console para manter limpo
});

module.exports = sequelize;
