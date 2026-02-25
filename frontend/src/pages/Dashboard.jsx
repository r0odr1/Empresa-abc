import { useAuth } from '../context/AuthContext';

const stats = [
  {
    icon: '👥',
    label: 'Usuarios',
    value: '128',
    color: 'blue',
    change: '+12%'
  },
  {
    icon: '📦',
    label: 'Pedidos Hoy',
    value: '47',
    color: 'cyan',
    change: '+8%'
  },
  {
    icon: '💳',
    label: 'Pagos Aprobados',
    value: '94%',
    color: 'green',
    change: '+2%'
  },
  {
    icon: '💰',
    label: 'Ingresos',
    value: '$12.4k',
    color: 'amber',
    change: '+15%'
  },
];

const recentOrders = [
  {
    id: 'PED-003',
    user: 'María García',
    amount: '$320',
    status: 'procesando',
    date: '2025-02-15'
  },
  {
    id: 'PED-002',
    user: 'Juan Pérez',
    amount: '$45',
    status: 'enviado',
    date: '2025-01-10'
  },
  {
    id: 'PED-001',
    user: 'Juan Pérez',
    amount: '$850',
    status: 'entregado',
    date: '2024-12-01'
  },
];

const statusBadge = s => {
  const map = {
    entregado:'success',
    enviado:'info',
    procesando:'warning',
    pendiente:'muted',
    cancelado:'danger'
  };

  return <span className={`badge badge-${map[s]||'muted'}`}>{s}</span>;
};

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="page">
      <div className="page-header">
        <h2>👋 Bienvenido, {user?.nombre?.split(' ')[0]}</h2>
        <p>Resumen general de la plataforma ABC</p>
      </div>

      <div className="stats-row">
        {stats.map(s => (
          <div key={s.label} className="stat-card">
            <div className={`stat-icon ${s.color}`}>{s.icon}</div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
            <small style={{color:'var(--success)',fontWeight:600}}>{s.change} este mes</small>
          </div>
        ))}
      </div>

      <div className="dash-grid">
        <div className="card">
          <h3 style={{marginBottom:16,fontSize:'1rem'}}>📦 Pedidos Recientes</h3>
          <div className="dash-list">
            {recentOrders.map(o => (
              <div key={o.id} className="dash-list-item">
                <div>
                  <div style={{fontWeight:600}}>{o.id}</div>
                  <div style={{fontSize:'.75rem',color:'var(--text-muted)'}}>{o.user} · {o.date}</div>
                </div>
                <div style={{display:'flex',alignItems:'center',gap:8}}>
                  <span style={{fontWeight:700}}>{o.amount}</span>
                  {statusBadge(o.status)}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 style={{marginBottom:16,fontSize:'1rem'}}>🔌 Estado de Microservicios</h3>
          <div className="dash-list">
            {[
              { name:'Usuarios Service', port:3001, ok:true },
              { name:'Pedidos Service', port:3002, ok:true },
              { name:'Pagos Service', port:3003, ok:true },
            ].map(svc => (
              <div key={svc.name} className="dash-list-item">
                <div>
                  <div style={{fontWeight:600}}>{svc.name}</div>
                  <div style={{fontSize:'.75rem',color:'var(--text-muted)'}}>localhost:{svc.port}</div>
                </div>
                <span className={`badge ${svc.ok ? 'badge-success' : 'badge-danger'}`}>
                  {svc.ok ? '● UP' : '● DOWN'}
                </span>
              </div>
            ))}
          </div>

          <div style={{marginTop:20}}>
            <div style={{display:'flex',justifyContent:'space-between',marginBottom:6,fontSize:'.8rem'}}>
              <span>Carga del sistema</span>
              <span style={{color:'var(--accent)',fontWeight:600}}>42%</span>
            </div>
            <div className="progress-bar-bg">
              <div className="progress-bar-fill" style={{width:'42%'}} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
