import { useState } from 'react';

const ORDERS = [
  {
    id:'PED-001',
    usuario:'Juan Pérez',
    productos:['Laptop','Mouse'],
    total:850,
    estado:'entregado',
    fecha:'2024-12-01',
    pago:'aprobado'
  },
  {
    id:'PED-002',
    usuario:'Juan Pérez',
    productos:['Teclado'],
    total:45,
    estado:'enviado',
    fecha:'2025-01-10',
    pago:'aprobado'
  },
  {
    id:'PED-003',
    usuario:'María García',
    productos:['Monitor','HDMI'],
    total:320,
    estado:'procesando',
    fecha:'2025-02-15',
    pago:'pendiente'
  },
  {
    id:'PED-004',
    usuario:'Carlos López',
    productos:['Silla Gamer'],
    total:220,
    estado:'pendiente',
    fecha:'2025-02-20',
    pago:'pendiente'
  },
  {
    id:'PED-005',
    usuario:'Ana Martínez',
    productos:['Auriculares'],
    total:75,
    estado:'cancelado',
    fecha:'2025-02-10',
    pago:'reembolsado'
  },
];

const STATUS_MAP = {
  entregado: 'badge-success',
  enviado: 'badge-info',
  procesando: 'badge-warning',
  pendiente: 'badge-muted',
  cancelado: 'badge-danger',
};
const PAGO_MAP = {
  aprobado: 'badge-success',
  pendiente: 'badge-warning',
  reembolsado: 'badge-danger',
};

export default function Orders() {
  const [filterEstado, setFilterEstado] = useState('todos');
  const [search, setSearch] = useState('');

  const filtered = ORDERS.filter((o) => {
    const ok1 =
      filterEstado === 'todos' ||
      o.estado === filterEstado;

    const ok2 =
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.usuario.toLowerCase().includes(search.toLowerCase());

    return ok1 && ok2;
  });

  const total = ORDERS.reduce((s, o) => {
    return s + o.total;
  }, 0);

  return (
    <div className="page">
      <div className="page-header" style={{display:'flex',justifyContent:'space-between',flexWrap:'wrap',gap:12}}>
        <div>
          <h2>📦 Pedidos</h2>
          <p>Total acumulado: <strong style={{color:'var(--accent)'}}>${total.toLocaleString()}</strong></p>
        </div>
      </div>

      {/* Filtros */}
      <div style={{display:'flex',gap:10,marginBottom:20,flexWrap:'wrap',alignItems:'center'}}>
        <input
          className="form-input"
          placeholder="🔍 Buscar pedido o usuario..."
          value={search}
          onChange={e=>setSearch(e.target.value)}
          style={{maxWidth:260}}
        />
        {['todos','pendiente','procesando','enviado','entregado','cancelado'].map(s => (
          <button key={s} className={`tab-btn ${filterEstado===s?'active':''}`} onClick={()=>setFilterEstado(s)}>
            {s.charAt(0).toUpperCase()+s.slice(1)}
          </button>
        ))}
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Usuario</th>
              <th>Productos</th>
              <th>Total</th>
              <th>Estado</th>
              <th>Pago</th>
              <th>Fecha</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr><td colSpan={7} style={{textAlign:'center',padding:32,color:'var(--text-muted)'}}>
                No hay pedidos con ese filtro
              </td></tr>
            )}
            {filtered.map(o => (
              <tr key={o.id}>
                <td><code style={{color:'var(--accent)',fontSize:'.8rem'}}>{o.id}</code></td>
                <td>{o.usuario}</td>
                <td style={{fontSize:'.8rem',color:'var(--text-muted)'}}>{o.productos.join(', ')}</td>
                <td><strong>${o.total.toLocaleString()}</strong></td>
                <td><span className={`badge ${STATUS_MAP[o.estado]}`}>{o.estado}</span></td>
                <td><span className={`badge ${PAGO_MAP[o.pago]}`}>{o.pago}</span></td>
                <td style={{color:'var(--text-muted)',fontSize:'.8rem'}}>{o.fecha}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}