var express = require('express')
var app = express()

app.set('view engine', 'ejs');

app.get('/', function(req, res) {
    var cursos = [{ descricao: "Lógica de Programação", ch: 40 },
        { descricao: "Python para Iniciantes", ch: 80 },
        { descricao: "Banco de Dados", ch: 40 },
        { descricao: "Desenvolvimento Web", ch: 80 },
    ];
    res.render('pages/index', 
        { cursos: cursos });

app.get('/sobre', function(req, res) {
    res.render('pages/sobre');
});
})


app.listen(3000);
console.log('Servidor rodando na porta 3000');