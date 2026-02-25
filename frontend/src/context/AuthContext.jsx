import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

/** Credenciales simuladas */
const USERS_DB = {
  'admin@abc.com': {
    password: 'admin123',
    rol: 'administrador',
    nombre: 'Admin Principal'
  },

  'usuario@abc.com': {
    password: 'user123',
    rol: 'usuario',
    nombre: 'Juan Pérez'
  },
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (email, password) => {
    const found = USERS_DB[email.toLowerCase()];

    if (!found || found.password !== password) {
      return { ok: false, error: 'Credenciales incorrectas' };
    }

    setUser({ email, rol: found.rol, nombre: found.nombre });
    
    return { ok: true };
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
