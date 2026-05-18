const express = require('express');
const app = express();

app.use(express.json());

/* =========================
   PASSO /AUTOR (HTML ou JSON)
========================= */
app.get('/autor', (req, res) => {
  const autor = {
    nome: "CÉSAR",
    curso: "TEC INFORMÁTICA"
  };

  if (req.headers.accept && req.headers.accept.includes('application/json')) {
    return res.json(autor);
  }

  res.send(`
    <html>
      <body>
        <h1>${autor.nome}</h1>
        <p>${autor.curso}</p>
      </body>
    </html>
  `);
});

/* =========================
   TEMA (OBJETO)
========================= */
let tema = {
  id: 1,
  nome: "Tecnologia"
};

/* =========================
   CRUD TEMA
========================= */

// GET
app.get('/tema', (req, res) => {
  res.json(tema);
});

// POST
app.post('/tema', (req, res) => {
  tema = req.body;
  res.status(201).json(tema);
});

// PUT
app.put('/tema', (req, res) => {
  tema = { ...tema, ...req.body };
  res.json(tema);
});

// DELETE
app.delete('/tema', (req, res) => {
  tema = null;
  res.json({ message: "Tema removido" });
});

/* =========================
   CATEGORIAS
========================= */
let categorias = [];

/* =========================
   CRUD CATEGORIAS
========================= */

// GET
app.get('/categorias', (req, res) => {
  res.json(categorias);
});

// POST
app.post('/categorias', (req, res) => {
  categorias.push(req.body);
  res.status(201).json(req.body);
});

// PUT
app.put('/categorias/:id', (req, res) => {
  categorias[req.params.id] = req.body;
  res.json(req.body);
});

// DELETE
app.delete('/categorias/:id', (req, res) => {
  categorias.splice(req.params.id, 1);
  res.json({ message: "Categoria removida" });
});

/* =========================
   SERVIDOR
========================= */
app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});