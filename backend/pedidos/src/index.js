const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3002;
const SERVICE_NAME = 'pedidos-service';
const VERSION = '1.0.0';

app.use(cors());
app.use(express.json());

/** Pedidos simulados */
const ESTADOS = ['pendiente', 'procesando', 'enviado', 'entregado', 'cancelado'];

const pedidos = [
  {
    id: 'PED-001',
    usuarioId: 2,
    productos: ['Laptop', 'Mouse'],
    total: 850.00,
    estado: 'entregado',
    fecha: '2024-12-01'
  },
  {
    id: 'PED-002',
    usuarioId: 2,
    productos: ['Teclado'],
    total: 45.00,
    estado: 'enviado',
    fecha: '2025-01-10'
  },
  {
    id: 'PED-003',
    usuarioId: 3,
    productos: ['Monitor', 'HDMI'],
    total: 320.00,
    estado: 'procesando',
    fecha: '2025-02-15'
  },
];

/** Health */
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
  const resumen = ESTADOS.reduce((acc, est) => {
    acc[est] = pedidos.filter(p => p.estado === est).length;
    return acc;
  }, {});

  res.json({
    service: SERVICE_NAME,
    version: VERSION,
    environment: process.env.NODE_ENV || 'development',
    port: PORT,
    totalPedidos: pedidos.length,
    resumenEstados: resumen,
    timestamp: new Date().toISOString(),
  });
});

/** CRUD */
app.get('/pedidos', (req, res) => {
  const { estado, usuarioId } = req.query;
  let result = pedidos;

  if (estado) {
    result = result.filter(p => p.estado === estado);
  }

  if (usuarioId) {
    result = result.filter(p => p.usuarioId === parseInt(usuarioId));
  }

  res.json({ data: result, total: result.length });
});

app.get('/pedidos/:id', (req, res) => {
  const pedido = pedidos.find(p => p.id === req.params.id);

  if (!pedido) {
    return res.status(404).json({ error: 'Pedido no encontrado' });
  }

  res.json({ data: pedido });
});

app.post('/pedidos', (req, res) => {
  const { usuarioId, productos } = req.body;

  if (!usuarioId || !productos?.length) {
    return res.status(400).json({ error: 'usuarioId y productos son requeridos' });
  }

  const newPedido = {
    id: `PED-${String(pedidos.length + 1).padStart(3, '0')}`,
    usuarioId,
    productos,
    total: productos.length * 100,
    estado: 'pendiente',
    fecha: new Date().toISOString().split('T')[0],
  };

  pedidos.push(newPedido);

  res.status(201).json({ data: newPedido, message: 'Pedido creado exitosamente' });
});

app.patch('/pedidos/:id/estado', (req, res) => {
  const pedido = pedidos.find(p => p.id === req.params.id);

  if (!pedido) {
    return res.status(404).json({ error: 'Pedido no encontrado' });
  }

  const { estado } = req.body;

  if (!ESTADOS.includes(estado)) {
    return res.status(400).json({ error: `Estado inválido. Válidos: ${ESTADOS.join(', ')}` });
  }

  pedido.estado = estado;

  res.json({ data: pedido, message: 'Estado actualizado' });
});

/** Start */
app.listen(PORT, () => {
  console.log(`✅ ${SERVICE_NAME} corriendo en http://localhost:${PORT}`);
});
