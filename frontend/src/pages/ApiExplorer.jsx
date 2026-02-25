import { useState, useEffect } from 'react';
import { api } from '../services/api';

const TABS = [
  {
    id:'posts',
    label:'📝 Posts',
    desc:'Publicaciones de la API pública'
  },
  {
    id:'users',
    label:'👤 Usuarios',
    desc:'Usuarios de JSONPlaceholder'
  },
  {
    id:'albums',
    label:'🖼️ Álbumes',
    desc:'Álbumes disponibles'
  },
  {
    id:'todos',
    label:'✅ Tareas',
    desc:'Lista de tareas'
  },
];

export default function ApiExplorer() {
  const [tab, setTab] = useState('posts');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchers = {
      posts:  api.getPosts,
      users:  api.getUsers,
      albums: api.getAlbums,
      todos:  api.getTodos,
    };

    setLoading(true);
    setError('');
    setData([]);

    fetchers[tab]().then(setData)
      .catch(() => setError('Error al cargar datos'))
      .finally(() => setLoading(false));
  }, [tab]);

  const current = TABS.find(t => t.id === tab);

  return (
    <div className="page">
      <div className="page-header">
        <h2>🌐 API Explorer</h2>
        <p>
          Datos en tiempo real desde{' '}
          <a href="https://jsonplaceholder.typicode.com" target="_blank" rel="noreferrer">
            jsonplaceholder.typicode.com
          </a>
        </p>
      </div>

      <div className="api-tabs">
        {TABS.map(t => (
          <button key={t.id} className={`tab-btn ${tab===t.id?'active':''}`} onClick={()=>setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="card" style={{marginBottom:16}}>
        <p style={{fontSize:'.85rem',color:'var(--text-muted)'}}>
          <strong style={{color:'var(--text)'}}>{current?.desc}</strong> · {data.length} registros cargados
        </p>
      </div>

      {loading && (
        <div className="loading-spinner">
          <div className="spinner" />
          Cargando datos...
        </div>
      )}

      {error && <div className="toast error">{error}</div>}

      {!loading && !error && (
        <>
          {tab === 'posts' && (
            <div className="card-grid">
              {data.map(p => (
                <div key={p.id} className="card" style={{cursor:'default'}}>
                  <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:10}}>
                    <span className="badge badge-info">#{p.id}</span>
                    <span style={{fontSize:'.72rem',color:'var(--text-muted)'}}>userId: {p.userId}</span>
                  </div>
                  <h4 style={{fontSize:'.9rem',marginBottom:8,textTransform:'capitalize',fontWeight:600}}>
                    {p.title}
                  </h4>
                  <p style={{fontSize:'.8rem',color:'var(--text-muted)',lineHeight:1.5}}>
                    {p.body.slice(0, 80)}…
                  </p>
                </div>
              ))}
            </div>
          )}

          {tab === 'users' && (
            <div className="table-wrapper">
              <table>
                <thead><tr><th>#</th><th>Nombre</th><th>Email</th><th>Ciudad</th><th>Empresa</th><th>Web</th></tr></thead>
                <tbody>
                  {data.map(u => (
                    <tr key={u.id}>
                      <td style={{color:'var(--text-muted)'}}>{u.id}</td>
                      <td><strong>{u.name}</strong><br/><small style={{color:'var(--text-muted)'}}>@{u.username}</small></td>
                      <td style={{color:'var(--accent)',fontSize:'.85rem'}}>{u.email}</td>
                      <td style={{fontSize:'.85rem'}}>{u.address?.city}</td>
                      <td style={{fontSize:'.85rem'}}>{u.company?.name}</td>
                      <td><a href={`https://${u.website}`} target="_blank" rel="noreferrer" style={{fontSize:'.8rem'}}>{u.website}</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'albums' && (
            <div className="card-grid">
              {data.map(a => (
                <div key={a.id} className="card" style={{display:'flex',alignItems:'center',gap:14}}>
                  <div style={{width:44,height:44,borderRadius:10,background:'var(--surface3)',display:'grid',placeItems:'center',fontSize:'1.3rem',flexShrink:0}}>🖼️</div>
                  <div>
                    <div style={{fontWeight:600,fontSize:'.85rem',textTransform:'capitalize'}}>{a.title}</div>
                    <div style={{fontSize:'.75rem',color:'var(--text-muted)'}}>Álbum #{a.id} · User {a.userId}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'todos' && (
            <div className="table-wrapper">
              <table>
                <thead><tr><th>#</th><th>Tarea</th><th>Usuario</th><th>Completada</th></tr></thead>
                <tbody>
                  {data.map(t => (
                    <tr key={t.id}>
                      <td style={{color:'var(--text-muted)'}}>{t.id}</td>
                      <td style={{textDecoration:t.completed?'line-through':'none',color:t.completed?'var(--text-muted)':'var(--text)',fontSize:'.875rem'}}>
                        {t.title}
                      </td>
                      <td style={{color:'var(--text-muted)'}}>User {t.userId}</td>
                      <td>
                        <span className={`badge ${t.completed?'badge-success':'badge-muted'}`}>
                          {t.completed ? '✓ Sí' : '○ No'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
}
