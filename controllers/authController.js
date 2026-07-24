// controllers/authController.js

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// ---------------------------------------------------------------
// CADASTRO (praticamente identico ao exemplo de sessao)
// ---------------------------------------------------------------
async function cadastrar(req, res) {
  try {
    const { nome, email, senha } = req.body;

    if (!nome || !email || !senha) {
      return res.status(400).json({ erro: 'Preencha nome, email e senha.' });
    }

    const usuarioExiste = await User.findOne({ where: { email } });
    if (usuarioExiste) {
      return res.status(409).json({ erro: 'Ja existe um usuario com este email.' });
    }

    const senhaHash = await bcrypt.hash(senha, 10);
    const novoUsuario = await User.create({ nome, email, senha: senhaHash });

    return res.status(201).json({
      mensagem: 'Usuario cadastrado com sucesso!',
      usuario: { id: novoUsuario.id, nome: novoUsuario.nome, email: novoUsuario.email },
    });
  } catch (erro) {
    console.error(erro);
    return res.status(500).json({ erro: 'Erro ao cadastrar usuario.' });
  }
}

// ---------------------------------------------------------------
// LOGIN
// ---------------------------------------------------------------
async function login(req, res) {
  try {
    const { email, senha } = req.body;

    const usuario = await User.findOne({ where: { email } });
    if (!usuario) {
      return res.status(401).json({ erro: 'Email ou senha invalidos.' });
    }

    const senhaConfere = await bcrypt.compare(senha, usuario.senha);
    if (!senhaConfere) {
      return res.status(401).json({ erro: 'Email ou senha invalidos.' });
    }

    // *** AQUI ESTA O CORACAO DA AUTENTICACAO POR JWT ***
    // Em vez de guardar o id do usuario em uma sessao no servidor,
    // criamos um TOKEN assinado contendo os dados que quisermos
    // (aqui: id e nome). Esse token e devolvido ao cliente, que
    // fica RESPONSAVEL por guarda-lo (ex: localStorage) e reenvia-lo
    // em toda requisicao futura.
    const token = jwt.sign(
      { id: usuario.id, nome: usuario.nome }, // payload: dados dentro do token
      process.env.JWT_SECRET,                 // segredo usado para assinar
      { expiresIn: process.env.JWT_EXPIRES_IN } // tempo de validade
    );

    return res.json({
      mensagem: `Login realizado com sucesso! Bem-vindo(a), ${usuario.nome}.`,
      token, // o cliente deve guardar isso e enviar em "Authorization: Bearer <token>"
    });
  } catch (erro) {
    console.error(erro);
    return res.status(500).json({ erro: 'Erro ao fazer login.' });
  }
}

// ---------------------------------------------------------------
// PERFIL (rota protegida)
// ---------------------------------------------------------------
async function perfil(req, res) {
  try {
    // Repare: aqui usamos "req.usuario.id", que foi decodificado
    // DIRETAMENTE do token pelo middleware — o servidor nao precisou
    // consultar nenhuma sessao guardada, so validar a assinatura.
    const usuario = await User.findByPk(req.usuario.id, {
      attributes: ['id', 'nome', 'email', 'createdAt'],
    });

    return res.json({
      mensagem: 'Estes sao os seus dados, vindos de uma rota protegida.',
      usuario,
      dica: 'Isso funcionou porque o token JWT enviado no cabecalho Authorization e valido e nao expirou.',
    });
  } catch (erro) {
    console.error(erro);
    return res.status(500).json({ erro: 'Erro ao buscar perfil.' });
  }
}

// ---------------------------------------------------------------
// LOGOUT
// ---------------------------------------------------------------
function logout(req, res) {
  // *** DIFERENCA IMPORTANTE ***
  // Com JWT nao existe "destruir a sessao no servidor", porque o
  // servidor nunca guardou nada! O token continua matematicamente
  // valido ate a sua data de expiracao (JWT_EXPIRES_IN).
  //
  // O "logout" de verdade, nesse modelo simples, e responsabilidade
  // do CLIENTE: ele apenas apaga o token guardado (ex: localStorage).
  //
  // Se quisermos poder revogar um token antes da hora (ex: usuario
  // reportou roubo de conta), precisamos de uma estrategia extra,
  // como uma "blacklist" de tokens revogados guardada em banco/Redis.
  // Isso foge do escopo deste exemplo introdutorio, mas fica registrado
  // aqui como um ponto de evolucao do projeto.
  return res.json({
    mensagem: 'Para "sair", basta o cliente apagar o token que guardou. ' +
      'O servidor nao guarda nenhum estado para apagar.',
  });
}

module.exports = { cadastrar, login, perfil, logout };
