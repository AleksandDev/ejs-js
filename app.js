require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const app = express();

const sequelize = require('./config/database');
const cursoRoutes = require('./routes/cursoRoutes');
const authRoutes = require('./routes/authRoutes');

app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: true }));

// Usar as rotas
app.use('/api', authRoutes);
app.use('/', cursoRoutes);
app.use((req, res, next) => {
    res.locals.isAuthenticated = req.isAuthenticated
        ? req.isAuthenticated()
        : false;

    next();
});

const PORT = process.env.PORT || 3001;

// Sincronizar com o banco e iniciar o servidor
sequelize.sync().then(() => {
    console.log('Banco de dados conectado com sucesso (Sequelize).');
    app.listen(PORT, () => {
        console.log(`Servidor subiu na porta ${PORT}`);
    });
}).catch(err => {
    console.error('Erro ao conectar ao banco de dados:', err);
});
