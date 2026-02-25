import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

export default function Settings() {
  const { dark, toggle } = useTheme();
  const { user } = useAuth();

  return (
    <div className="page">
      <div className="page-header">
        <h2>⚙️ Configuración</h2>
        <p>Ajustes generales de la plataforma</p>
      </div>

      <div style={{display:'flex',flexDirection:'column',gap:16,maxWidth:600}}>

        <div className="card">
          <h3 style={{marginBottom:16,fontSize:'1rem'}}>👤 Mi cuenta</h3>
          <div style={{display:'flex',flexDirection:'column',gap:12}}>
            <div className="form-group">
              <label className="form-label">Nombre</label>
              <input className="form-input" defaultValue={user?.nombre} readOnly />
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input className="form-input" defaultValue={user?.email} readOnly />
            </div>
            <div className="form-group">
              <label className="form-label">Rol</label>
              <input className="form-input" defaultValue={user?.rol} readOnly />
            </div>
          </div>
        </div>

        <div className="card">
          <h3 style={{marginBottom:16,fontSize:'1rem'}}>🎨 Apariencia</h3>
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'12px 0'}}>
            <div>
              <div style={{fontWeight:600,fontSize:'.9rem'}}>Modo oscuro</div>
              <div style={{fontSize:'.8rem',color:'var(--text-muted)'}}>
                Actualmente: {dark ? 'Oscuro 🌙' : 'Claro ☀️'}
              </div>
            </div>
            <button className={`btn ${dark?'btn-ghost':'btn-primary'}`} onClick={toggle}>
              {dark ? '☀️ Activar claro' : '🌙 Activar oscuro'}
            </button>
          </div>
        </div>

        <div className="card">
          <h3 style={{marginBottom:16,fontSize:'1rem'}}>🔌 Endpoints de microservicios</h3>
          {[
            {
              name:'Usuarios',
              url:'http://localhost:3001',
              methods:[
                '/health','/status','/usuarios'
              ]
            },
            {
              name:'Pedidos',
              url:'http://localhost:3002',
              methods:[
                '/health','/status','/pedidos'
              ]
            },
            {
              name:'Pagos',
              url:'http://localhost:3003',
              methods:[
                '/health','/status','/pagos'
              ]
            },
          ].map(svc => (
            <div key={svc.name} style={{marginBottom:16,paddingBottom:16,borderBottom:'1px solid var(--border)'}}>
              <div style={{fontWeight:600,marginBottom:6}}>{svc.name} Service</div>
              <code style={{color:'var(--accent)',fontSize:'.8rem'}}>{svc.url}</code>
              <div style={{display:'flex',gap:6,marginTop:8,flexWrap:'wrap'}}>
                {svc.methods.map(m => (
                  <span key={m} style={{background:'var(--surface2)',border:'1px solid var(--border)',borderRadius:6,padding:'2px 8px',fontSize:'.75rem',fontFamily:'monospace'}}>
                    {m}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}