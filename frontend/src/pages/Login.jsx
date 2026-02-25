import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export default function Login() {
  const { login } = useAuth();
  const { dark, toggle } = useTheme();

  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [apiErr, setApiErr] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};

    if (!form.email) {
      e.email = 'El correo es requerido';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      e.email = 'Correo inválido';
    }

    if (!form.password) {
      e.password = 'La contraseña es requerida';
    } else if (form.password.length < 4) {
      e.password = 'Mínimo 4 caracteres';
    }

    return e;
  }

  const handleChange = (e) => {
    setForm((f) => {
      return { ...f, [e.target.name]: e.target.value };
    });

    if (errors[e.target.name]) {
      setErrors((er) => {
        return { ...er, [e.target.name]: '' };
      });
    }

    setApiErr('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const errs = validate();

    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    setLoading(true);

    await new Promise((r) => {
      setTimeout(r, 600);
    });

    const result = login(form.email, form.password);

    setLoading(false);

    if (!result.ok) {
      setApiErr(result.error);
    }
  };

  return (
    <div className="login-page">
      <div className="login-bg-circle c1" />
      <div className="login-bg-circle c2" />

      <button
        className="btn btn-ghost"
        onClick={toggle}
        style={{ position:'absolute', top:20, right:20 }}
        title="Cambiar tema"
      >
        {dark ? '☀️ Claro' : '🌙 Oscuro'}
      </button>

      <div className="login-card">
        <div className="login-header">
          <div className="big-logo">A</div>
          <h1>ABC Platform</h1>
          <p>Gestión de Pedidos · Inicia sesión</p>
        </div>

        {apiErr && (
          <div className="toast error" style={{marginBottom:16}}>
            ❌ {apiErr}
          </div>
        )}

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label className="form-label">Correo electrónico</label>
            <input
              type="email"
              name="email"
              className={`form-input ${errors.email ? 'error' : ''}`}
              placeholder="admin@abc.com"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
            />
            {errors.email && <span className="form-error">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Contraseña</label>
            <input
              type="password"
              name="password"
              className={`form-input ${errors.password ? 'error' : ''}`}
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange}
              autoComplete="current-password"
            />
            {errors.password && <span className="form-error">{errors.password}</span>}
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? '⏳ Autenticando...' : '→ Ingresar'}
          </button>
        </form>

        <div className="login-hint">
          <strong>Cuentas de prueba:</strong><br/>
          🔵 <strong>admin@abc.com</strong> / admin123 (Administrador)<br/>
          🟢 <strong>usuario@abc.com</strong> / user123 (Usuario)
        </div>
      </div>
    </div>
  );
}
