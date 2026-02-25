const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3003;
const SERVICE_NAME = 'pagos-service';
const VERSION = '1.0.0';

app.use(cors());
app.use(express.json());

/** Pagos simulados */
const METODOS = ['tarjeta_credito', 'tarjeta_debito', 'transferencia', 'efectivo'];
const ESTADOS_PAGO = ['pendiente', 'aprobado', 'rechazado', 'reembolsado'];

const pagos = [
  {
    id: 'PAG-001',
    pedidoId: 'PED-001',
    monto: 850.00,
    metodo: 'tarjeta_credito',
    estado: 'aprobado',
    fecha: '2024-12-01'
  },
  {
    id: 'PAG-002',
    pedidoId: 'PED-002',
    monto: 45.00,
    metodo: 'transferencia',
    estado: 'aprobado',
    fecha: '2025-01-10'
  },
  {
    id: 'PAG-003',
    pedidoId: 'PED-003',
    monto: 320.00,
    metodo: 'tarjeta_debito',
    estado: 'pendiente',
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
  const totalAprobado = pagos
    .filter((p) => {
      return p.estado === 'aprobado';
    })
    .reduce((sum, p) => {
      return sum + p.monto;
    }, 0);

  res.json({
    service: SERVICE_NAME,
    version: VERSION,
    environment: process.env.NODE_ENV || 'development',
    port: PORT,
    totalPagos: pagos.length,
    montoTotalAprobado: totalAprobado.toFixed(2),
    metodosAceptados: METODOS,
    timestamp: new Date().toISOString(),
  });
});

/** CRUD */
app.get('/pagos', (req, res) => {
  const { estado, pedidoId } = req.query;
  let result = pagos;

  if (estado) {
    result = result.filter((p) => {
      return p.estado === estado;
    });
  }

  if (pedidoId) {
    result = result.filter((p) => {
      return p.pedidoId === pedidoId;
    });
  }

  res.json({ data: result, total: result.length });
});

app.get('/pagos/:id', (req, res) => {
  const pago = pagos.find((p) => {
    return p.id === req.params.id;
  });

  if (!pago) {
    return res.status(404).json({ error: 'Pago no encontrado' });
  }

  res.json({ data: pago });
});

app.post('/pagos', (req, res) => {
  const { pedidoId, monto, metodo } = req.body;

  if (!pedidoId || !monto || !metodo) {
    return res.status(400).json({ error: 'pedidoId, monto y metodo son requeridos' });
  }

  if (!METODOS.includes(metodo)) {
    return res.status(400).json({ error: `Método inválido. Válidos: ${METODOS.join(', ')}` });
  }

  // Simular aprobacion
  const aprobado = Math.random() > 0.1;
  const newPago = {
    id: `PAG-${String(pagos.length + 1).padStart(3, '0')}`,
    pedidoId,
    monto: parseFloat(monto),
    metodo,
    estado: aprobado ? 'aprobado' : 'rechazado',
    fecha: new Date().toISOString().split('T')[0],
    referencia: aprobado ? `REF-${Date.now()}` : null,
  };

  pagos.push(newPago);

  res.status(201).json({
    data: newPago,
    message: aprobado ? 'Pago procesado exitosamente' : 'Pago rechazado'
  });
});

app.post('/pagos/:id/reembolso', (req, res) => {
  const pago = pagos.find((p) => {
    return p.id === req.params.id;
  });

  if (!pago) {
    return res.status(404).json({ error: 'Pago no encontrado' });
  }

  if (pago.estado !== 'aprobado') {
    return res.status(400).json({ error: 'Solo se pueden reembolsar pagos aprobados' });
  }

  pago.estado = 'reembolsado';

  res.json({ data: pago, message: 'Reembolso procesado exitosamente' });
});

/** Start */
app.listen(PORT, () => {
  console.log(`✅ ${SERVICE_NAME} corriendo en http://localhost:${PORT}`);
});
