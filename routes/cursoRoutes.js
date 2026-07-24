const express = require('express');
const router = express.Router();
const cursoController = require('../controllers/cursoController');
const autenticar = require('../routes/authRoutes')

// Listar Cursos
router.get('/curso', cursoController.listarCursos);

// Salvar Curso
router.post('/cursos/salvar', autenticar, cursoController.salvarCurso);

// Renderizar tela de edição
router.get('/editar/:id', autenticar, cursoController.renderizarEdicao);

// Atualizar Curso
router.post('/atualizar/:id', autenticar, cursoController.atualizarCurso);

// Deletar Curso
router.get('/curso/deletar/:id', autenticar, cursoController.deletarCurso);

module.exports = router;
