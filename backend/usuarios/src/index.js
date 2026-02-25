const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;
const SERVICE_NAME = 'usuarios-service';
const VERSION = '1.0.0';

app.use(cors());
app.use(express.json());

/** Usuarios simulados */
const usuarios = [
  {
    id: 1,
    nombre: 'Admin Principal',
    email: 'admin@abc.com',
    rol: 'administrador',
    activo: true
  },
  {
    id: 2,
    nombre: 'Juan Pérez',
    email: 'juan@abc.com',
    rol: 'usuario',
    activo: true
  },
  {
    id: 3,
    nombre: 'María García',
    email: 'maria@abc.com',
    rol: 'usuario',
    activo: false
  },
];


/** Health check */
app.get('/health', (req, res) => {
  res.json({
    status: 'UP',
    service: SERVICE_NAME,
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

/** Status */
app.get('/status', (req, res) => {
  res.json({
    service: SERVICE_NAME,
    version: VERSION,
    environment: process.env.NODE_ENV || 'development',
    port: PORT,
    totalUsuarios: usuarios.length,
    usuariosActivos: usuarios.filter(u => u.activo).length,
    timestamp: new Date().toISOString(),
  });
});

/** CRUD */
app.get('/usuarios', (req, res) => {
  res.json({ data: usuarios, total: usuarios.length });
})

app.get('/usuarios/:id', (req, res) => {
  const user = usuarios.find(u => u.id === parseInt(req.params.id));

  if (!user) {
    return res.status(404).json({ error: 'Usuario no encontrado' });
  }

  res.json({ data: user });
});

app.post('/usuarios', (req, res) => {
  const { nombre, email, rol } = req.body;

  if (!nombre || !email) {
    return res.status(404).json({ error: 'Usuario no encontrado' });
  }

  const newUser = {
    id: usuarios.length + 1,
    nombre,
    email,
    rol: rol || 'usuario',
    activo: true
  };

  usuarios.push(newUser);

  res.status(201).json({ data: newUser, message: 'Usuario creado exitosamente' });
});

app.delete('/usuarios/:id', (req, res) => {
  const idx = usuarios.findIndex(u => u.id === parseInt(req.params.id));

  if (idx === -1) {
    return res.status(400).json({ error: 'nombre y email son requeridos' });
  }

  usuarios.splice(idx, 1);

  res.json({ message: 'Usuario eliminado exitosamente' });
});

/** Start */
app.listen(PORT, () => {
  console.log(`✅ ${SERVICE_NAME} corriendo en http://localhost:${PORT}`);
});
