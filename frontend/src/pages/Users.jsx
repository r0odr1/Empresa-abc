import { useState } from 'react';

const INITIAL = [
  {
    id:1,
    nombre:'Admin Principal',
    email:'admin@abc.com',
    rol:'administrador',
    activo:true
  },
  {
    id:2,
    nombre:'Juan Pérez',
    email:'juan@abc.com',
    rol:'usuario',
    activo:true
  },
  {
    id:3,
    nombre:'María García',
    email:'maria@abc.com',
    rol:'usuario',
    activo:false },
  {
    id:4,
    nombre:'Carlos López',
    email:'carlos@abc.com',
    rol:'usuario',
    activo:true
  },
  {
    id:5,
    nombre:'Ana Martínez',
    email:'ana@abc.com',
    rol:'administrador',
    activo:true
  },
];

export default function Users() {
  const [users, setUsers] = useState(INITIAL);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('todos');

  const filtered = users.filter(u => {
    const matchSearch = u.nombre.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());

    const matchFilter = filter === 'todos'
      || (filter === 'activos'   && u.activo)
      || (filter === 'inactivos' && !u.activo)
      || filter === u.rol;

    return matchSearch && matchFilter;
  });

  const toggleActive = (id) => {
    setUsers((us) => {
      return us.map((u) => {
        if (u.id === id) {
          return {
            ...u,
            activo: !u.activo,
          };
        } else {
          return u;
        }
      });
    });
  };

  return (
    <div className="page">
      <div className="page-header" style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',flexWrap:'wrap',gap:12}}>
        <div>
          <h2>👥 Usuarios</h2>
          <p>Gestión de usuarios del sistema ({users.filter(u=>u.activo).length} activos)</p>
        </div>
      </div>

      <div style={{display:'flex',gap:10,marginBottom:20,flexWrap:'wrap',alignItems:'center'}}>
        <input
          className="form-input"
          placeholder="🔍 Buscar usuario..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{maxWidth:240}}
        />
        {['todos','activos','inactivos','administrador','usuario'].map(f => (
          <button
            key={f}
            className={`tab-btn ${filter===f?'active':''}`}
            onClick={()=>setFilter(f)}
          >
            {f.charAt(0).toUpperCase()+f.slice(1)}
          </button>
        ))}
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Nombre</th>
              <th>Email</th>
              <th>Rol</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr><td colSpan={6} style={{textAlign:'center',padding:32,color:'var(--text-muted)'}}>
                No hay usuarios que coincidan con el filtro
              </td></tr>
            )}
            {filtered.map(u => (
              <tr key={u.id}>
                <td style={{color:'var(--text-muted)',fontFamily:'monospace'}}>{u.id}</td>
                <td>
                  <div style={{display:'flex',alignItems:'center',gap:10}}>
                    <div className="avatar" style={{width:32,height:32,fontSize:'.7rem'}}>
                      {u.nombre.split(' ').map(n=>n[0]).join('').slice(0,2)}
                    </div>
                    {u.nombre}
                  </div>
                </td>
                <td style={{color:'var(--text-muted)'}}>{u.email}</td>
                <td>
                  <span className={`badge ${u.rol==='administrador'?'badge-info':'badge-success'}`}>
                    {u.rol}
                  </span>
                </td>
                <td>
                  <span className={`badge ${u.activo?'badge-success':'badge-muted'}`}>
                    {u.activo ? '● Activo' : '○ Inactivo'}
                  </span>
                </td>
                <td>
                  <button
                    className={`btn ${u.activo?'btn-ghost':'btn-primary'}`}
                    style={{fontSize:'.75rem',padding:'5px 10px'}}
                    onClick={()=>toggleActive(u.id)}
                  >
                    {u.activo ? 'Desactivar' : 'Activar'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}