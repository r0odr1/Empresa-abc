import { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import Orders from './pages/Orders';
import Payments from './pages/Payments';
import ApiExplorer from './pages/ApiExplorer';
import Settings from './pages/Settings';
import Sidebar from './components/Sidebar';

import './index.css';

const PAGE_TITLES = {
  dashboard: 'Dashboard',
  users: 'Usuarios',
  orders: 'Pedidos',
  payments: 'Pagos',
  api: 'API Explorer',
  settings: 'Configuración',
};

function Shell() {
  const { user } = useAuth();
  const { dark, toggle } = useTheme();
  const [page, setPage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!user) return <Login />;

  const renderPage = () => {
    switch (page) {
      case 'dashboard': return <Dashboard />;
      case 'users': return <Users />;
      case 'orders': return <Orders />;
      case 'payments': return <Payments />;
      case 'api': return <ApiExplorer />;
      case 'settings': return <Settings />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="app-shell">
      <Sidebar
        active={page}
        onChange={setPage}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="main-content">

        <header className="topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              className="hamburger"
              onClick={() => setSidebarOpen(o => !o)}
              aria-label="Menú"
            >
              ☰
            </button>
            <span className="topbar-title">{PAGE_TITLES[page]}</span>
          </div>

          <div className="topbar-actions">
            <button className="btn-icon" onClick={toggle} title="Cambiar tema">
              {dark ? '☀️' : '🌙'}
            </button>
            <div className="avatar" style={{ width: 34, height: 34, fontSize: '.75rem', cursor: 'default' }}>
              {user.nombre?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
            </div>
          </div>
        </header>


        <main key={page}>
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Shell />
      </AuthProvider>
    </ThemeProvider>
  );
}
