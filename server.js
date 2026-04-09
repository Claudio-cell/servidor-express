const express = require('express');
const app = express();


app.use(express.json());


app.get('/saudacao', (req, res) => {
  const nome = req.query.nome;

  if (!nome) {
    return res.status(400).json({ erro: 'Nome não informado' });
  }

  res.json({ mensagem: `Olá, ${nome}!` });
});

app.post('/usuario', (req, res) => {
  const nome = req.body.nome;

  if (!nome) {
    return res.status(400).json({ erro: 'Nome não informado no body' });
  }

  res.json({ mensagem: `Usuário ${nome} criado com sucesso!` });
});


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});