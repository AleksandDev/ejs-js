// middlewares/authMiddleware.js
//
// Este e o "porteiro" das rotas protegidas, so que agora do jeito JWT.
//
// DIFERENCA FUNDAMENTAL em relacao a sessao:
// O servidor NAO guarda nada sobre "quem esta logado". Ele nao tem
// memoria nenhuma do usuario. Em vez disso, o PROPRIO CLIENTE
// (navegador, app mobile, Postman...) envia, em toda requisicao,
// um "token" (o JWT) dentro do cabecalho HTTP "Authorization".
//
// Esse token e como uma carteira de identidade assinada digitalmente:
// o servidor so precisa CONFERIR A ASSINATURA (usando o JWT_SECRET)
// para saber que o token e legitimo e nao foi adulterado, sem
// precisar consultar banco de dados nem memoria nenhuma.
// Isso torna o JWT "stateless" (sem estado no servidor).

const jwt = require('jsonwebtoken');

function autenticar(req, res, next) {
  // O token normalmente chega assim: "Authorization: Bearer <token>"
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ erro: 'Token nao fornecido.' });
  }

  const partes = authHeader.split(' ');
  if (partes.length !== 2 || partes[0] !== 'Bearer') {
    return res.status(401).json({ erro: 'Formato de token invalido. Use: Bearer <token>' });
  }

  const token = partes[1];

  try {
    // jwt.verify confere a assinatura E confere se o token nao expirou.
    // Se tudo estiver certo, devolve o "payload" (os dados que colocamos
    // dentro do token no momento do login).
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    // Anexamos os dados do usuario na propria requisicao, para que
    // as proximas funcoes (controllers) possam usa-los.
    req.usuario = { id: payload.id, nome: payload.nome };

    return next();
  } catch (erro) {
    // Isso cai aqui se o token estiver expirado, adulterado ou for falso.
    return res.status(401).json({ erro: 'Token invalido ou expirado.' });
  }
}

module.exports = autenticar;
