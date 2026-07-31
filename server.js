const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory database for CRUD items
let items = [
  { id: 1, title: 'Configurar entorno Git Flow', category: 'DevOps', status: 'Completado', date: '2026-07-31' },
  { id: 2, title: 'Implementar formulario de login', category: 'Frontend', status: 'En Progreso', date: '2026-07-31' },
  { id: 3, title: 'Validar entradas de usuario', category: 'Backend', status: 'Pendiente', date: '2026-07-31' }
];

// READ all
app.get('/api/items', (req, res) => {
  res.json(items);
});

// CREATE item
app.post('/api/items', (req, res) => {
  const { title, category, status, date } = req.body;
  if (!title) {
    return res.status(400).json({ error: 'El título es obligatorio' });
  }
  const newItem = {
    id: items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1,
    title,
    category: category || 'General',
    status: status || 'Pendiente',
    date: date || new Date().toISOString().split('T')[0]
  };
  items.push(newItem);
  res.status(201).json(newItem);
});

// UPDATE item
app.put('/api/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = items.findIndex(i => i.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Item no encontrado' });
  }
  items[index] = { ...items[index], ...req.body, id };
  res.json(items[index]);
});

// DELETE item
app.delete('/api/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  items = items.filter(i => i.id !== id);
  res.json({ message: 'Item eliminado correctamente', id });
});

app.listen(PORT, () => {
  console.log(`Servidor CRUD ejecutándose en http://localhost:${PORT}`);
});

// [feature/payment-api-integration] Integrate recurring subscription payment gateway endpoints
