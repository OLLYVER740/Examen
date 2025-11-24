const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir archivos estáticos
app.use(express.static('public'));

// Routes
app.use('/api/estudiantes', require('./src/routes/estudiantes'));
app.use('/api/materias', require('./src/routes/materias'));
app.use('/api/notas', require('./src/routes/notas'));


app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/registrar', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'registrar.html'));
});

app.get('/registrar-estudiante', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'registrar-estudiante.html'));
});

app.get('/estudiante/:id', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'estudiante.html'));
});

app.get('/editar-estudiante/:id', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'editar-estudiante.html'));
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});