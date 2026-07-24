// routes/authRoutes.js

const express = require('express');
const router = express.Router();

const { cadastrar, login, perfil, logout } = require('../controllers/authController');
const autenticar = require('../middlewares/authMiddleware');

router.post('/cadastro', cadastrar);
router.post('/login', login);

// Rota protegida: o middleware "autenticar" agora valida o TOKEN
// enviado no cabecalho, em vez de olhar um cookie de sessao.
router.get('/perfil', autenticar, perfil);

router.post('/logout', autenticar, logout);

module.exports = router;
