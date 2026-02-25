import { useState } from 'react';

const PAGOS = [
  {
    id:'PAG-001',
    pedidoId:'PED-001',
    usuario:'Juan Pérez',
    monto:850,
    metodo:'Tarjeta Crédito',
    estado:'aprobado',
    fecha:'2024-12-01'
  },
  {
    id:'PAG-002',
    pedidoId:'PED-002',
    usuario:'Juan Pérez',
    monto:45,
    metodo:'Transferencia',
    estado:'aprobado',
    fecha:'2025-01-10'
  },
  {
    id:'PAG-003',
    pedidoId:'PED-003',
    usuario:'María García',
    monto:320,
    metodo:'Tarjeta Débito',
    estado:'pendiente',
    fecha:'2025-02-15'
  },
  {
    id:'PAG-004',
    pedidoId:'PED-004',
    usuario:'Carlos López',
    monto:220,
    metodo:'Efectivo',
    estado:'pendiente',
    fecha:'2025-02-20'
  },
  {
    id:'PAG-005',
    pedidoId:'PED-005',
    usuario:'Ana Martínez',
    monto:75,
    metodo:'Tarjeta Crédito',
    estado:'reembolsado',
    fecha:'2025-02-10'
  },
];

const ST_MAP = {
  aprobado:'badge-success',
  pendiente:'badge-warning',
  reembolsado:'badge-danger',
  rechazado:'badge-danger'
};

export default function Payments() {
  const [filter, setFilter] = useState('todos');

  const filtered = (() => {
    if (filter === 'todos') {
      return PAGOS;
    } else {
      return PAGOS.filter((p) => {
        return p.estado === filter;
      });
    }
  })();

  const totalAprobado = PAGOS
    .filter((p) => {
      return p.estado === 'aprobado';
    })
    .reduce((s, p) => {
      return s + p.monto;
    }, 0);

  return (
    <div className="page">
      <div className="page-header" style={{display:'flex',justifyContent:'space-between',flexWrap:'wrap',gap:12}}>
        <div>
          <h2>💳 Pagos</h2>
          <p>Total aprobado: <strong style={{color:'var(--success)'}}>${totalAprobado.toLocaleString()}</strong></p>
        </div>
      </div>

      <div className="stats-row" style={{marginBottom:20}}>
        {[
          {
            label:'Aprobados',
            val: PAGOS.filter(p=>p.estado==='aprobado').length,
            color:'green'
          },
          {
            label:'Pendientes',
            val: PAGOS.filter(p=>p.estado==='pendiente').length,
            color:'amber'}
            ,
          {
            label:'Reembolsados',
            val: PAGOS.filter(p=>p.estado==='reembolsado').length,
            color:'blue'
          },
          {
            label:'Total',
            val: PAGOS.length,
            color:'cyan'
          },
        ].map(s => (
          <div key={s.label} className="stat-card" style={{padding:'14px 16px'}}>
            <div className={`stat-icon ${s.color}`} style={{width:36,height:36,fontSize:'1.1rem'}}>💳</div>
            <div className="stat-value" style={{fontSize:'1.4rem'}}>{s.val}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{display:'flex',gap:8,marginBottom:16,flexWrap:'wrap'}}>
        {['todos','aprobado','pendiente','reembolsado'].map(f => (
          <button key={f} className={`tab-btn ${filter===f?'active':''}`} onClick={()=>setFilter(f)}>
            {f.charAt(0).toUpperCase()+f.slice(1)}
          </button>
        ))}
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>ID Pago</th>
              <th>Pedido</th>
              <th>Usuario</th>
              <th>Monto</th>
              <th>Método</th>
              <th>Estado</th>
              <th>Fecha</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id}>
                <td><code style={{fontSize:'.8rem',color:'var(--accent)'}}>{p.id}</code></td>
                <td><code style={{fontSize:'.8rem',color:'var(--text-muted)'}}>{p.pedidoId}</code></td>
                <td>{p.usuario}</td>
                <td><strong>${p.monto.toLocaleString()}</strong></td>
                <td style={{fontSize:'.85rem'}}>{p.metodo}</td>
                <td><span className={`badge ${ST_MAP[p.estado]}`}>{p.estado}</span></td>
                <td style={{color:'var(--text-muted)',fontSize:'.8rem'}}>{p.fecha}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
