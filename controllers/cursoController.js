const auth = require('../routes/authRoutes')
const Curso = require('../models/curso');

exports.isAuthenticated = (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        if (!token) {
            return res.status(401).json({ erro: 'Token nao fornecido.' });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.usuario = decoded;
        next();
    } catch (erro) {
        console.error(erro);
        return res.status(401).json({ erro: 'Token invalido ou expirado.' });
    }
}

exports.listarCursos = async (req, res) => {
    try {
        const cursos = await Curso.findAll({ raw: true });
        // O EJS espera `dados` no formato do resultado da query
        res.render('curso', { dados: cursos });
    } catch (error) {
        console.error('Erro ao listar cursos:', error);
        res.status(500).send('Erro interno no servidor');
    }
};

exports.salvarCurso = async (req, res) => {
    if (!auth.isAuthenticated(req, res)) {
        return;
    }
    try {
        const dados = req.body;
        // Se as chaves do body estiverem em minúsculo, mapeamos para as colunas
        // Se já estiverem de acordo com o form, passamos direto
        await Curso.create({
            DESCRICAO: dados.descricao || dados.DESCRICAO,
            CARGA_HORARIA: dados.carga_horaria || dados.CARGA_HORARIA,
            ANO_LANCAMENTO: dados.ano_lancamento || dados.ANO_LANCAMENTO
        });
        res.redirect('/curso');
    } catch (error) {
        console.error('Erro ao salvar curso:', { error });
        res.status(500).send('Erro interno no servidor');
    }
};

exports.renderizarEdicao = async (req, res) => {
    try {
        const curso = await Curso.findByPk(req.params.id, { raw: true });
        if (curso) {
            // views/editar.ejs usa: id, descricao, carga_horaria (minúsculas no controller antigo)
            res.render('editar', {
                id: curso.ID,
                descricao: curso.DESCRICAO,
                carga_horaria: curso.CARGA_HORARIA,
                ano_lancamento: curso.ANO_LANCAMENTO,
            });
        } else {
            res.status(404).send('Curso não encontrado');
        }
    } catch (error) {
        console.error('Erro ao buscar curso para edição:', error);
        res.status(500).send('Erro interno no servidor');
    }
};

exports.atualizarCurso = async (req, res) => {
    if (!auth.isAuthenticated(req, res)) {
        return;
    }
    try {
        const dados = req.body;
        await Curso.update({
            DESCRICAO: dados.descricao || dados.DESCRICAO,
            CARGA_HORARIA: dados.carga_horaria || dados.CARGA_HORARIA,
            ANO_LANCAMENTO: dados.ano_lancamento || dados.ANO_LANCAMENTO
        }, {
            where: { ID: req.params.id }
        });
        res.redirect('/curso');
    } catch (error) {
        console.error('Erro ao atualizar curso:', error);
        res.status(500).send('Erro interno no servidor');
    }
};

exports.deletarCurso = async (req, res) => {
    if (!auth.isAuthenticated(req, res)) {
        return;
    }
    try {
        await Curso.destroy({
            where: { ID: req.params.id }
        });
        res.redirect('/curso');
    } catch (error) {
        console.error('Erro ao deletar curso:', error);
        res.status(500).send('Erro interno no servidor');
    }
};
