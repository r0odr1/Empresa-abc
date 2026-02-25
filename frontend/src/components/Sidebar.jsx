import { useAuth } from '../context/AuthContext';

const ALL_MENU = [
  {
    id: 'dashboard',
    icon: '⊞',
    label: 'Dashboard',
    minRol: 'usuario'
  },
  {
    id: 'users',
    icon: '👥',
    label: 'Usuarios',
    minRol: 'usuario'
  },
  {
    id: 'orders',
    icon: '📦',
    label: 'Pedidos',
    minRol: 'usuario'
  },
  {
    id: 'payments',
    icon: '💳',
    label: 'Pagos',
    minRol: 'administrador'
  },
  {
    id: 'api',
    icon: '🌐',
    label: 'API Explorer',
    minRol: 'administrador'
  },
  {
    id: 'settings',
    icon: '⚙️',
    label: 'Configuración',
    minRol: 'administrador'
  },
];

export default function Sidebar({ active, onChange, open, onClose }) {
  const { user, logout } = useAuth();

  const menu = user?.rol === 'administrador' ?
    ALL_MENU :
    ALL_MENU.slice(0, 3);

  const initials = user?.nombre?.split(' ')
    .map(n => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <>
      {/* overlay movil */}
      <div className={`overlay ${open ? 'active' : ''}`} onClick={onClose} />

      <aside className={`sidebar ${open ? 'open' : ''}`}>

        <div className="sidebar-logo">
          <span className="logo-badge">
            <span className="logo-icon">A</span>
            ABC Platform
          </span>
        </div>


        <div className="sidebar-user">
          <div className="user-chip">
            <div className="avatar">{initials}</div>
            <div className="user-info">
              <div className="name">{user?.nombre}</div>
              <span className={`role-tag ${user?.rol}`}>{user?.rol}</span>
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section-label">Navegación</div>

          {menu.map(item => (
            <button
              key={item.id}
              className={`nav-item ${active === item.id ? 'active' : ''}`}
              onClick={() => { onChange(item.id); onClose(); }}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="btn btn-danger" onClick={logout} style={{width:'100%', justifyContent:'center'}}>
            🚪 Cerrar sesión
          </button>
        </div>
      </aside>
    </>
  );
}
