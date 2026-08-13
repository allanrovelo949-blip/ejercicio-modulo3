const express = require('express');
const app = express();

app.use(express.json());

let elementos = [
  { id: '1', nombre: 'Elemento Base Backend' }
];

app.get('/api/elementos', (req, res) => {
  res.json(elementos);
});

app.post('/api/elementos', (req, res) => {
  const nuevo = {
    id: Math.random().toString(),
    nombre: req.body.nombre
  };
  elementos.push(nuevo);
  res.status(201).json({ success: true, item: nuevo });
});

app.listen(3000);
