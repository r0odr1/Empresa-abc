# ABC Platform · MVP de Microservicios

> Plataforma de gestión de pedidos construida con arquitectura de microservicios, frontend en React y comunicación REST.

---

## 📐 Diagrama de Arquitectura

![Arquitectura ABC Platform](./arquitectura/diagrama.svg)

---

## 🏗️ Estructura del repositorio

```
abc-platform/
├── frontend/                  # Aplicación React
│   ├── public/
│   └── src/
│       ├── components/        # Sidebar
│       ├── context/           # AuthContext, ThemeContext
│       ├── pages/             # Dashboard, Users, Orders, Payments, ApiExplorer, Settings
│       └── services/          # api.js (JSONPlaceholder)
├── backend/
│   ├── docker-compose.yml     # Orquestación de los 3 servicios
│   ├── usuarios/              # Microservicio de Usuarios (:3001)
│   ├── pedidos/               # Microservicio de Pedidos (:3002)
│   └── pagos/                 # Microservicio de Pagos (:3003)
├── arquitectura/
│   ├── diagrama.svg           # Diagrama visual
│   └── decisiones.md          # Justificación técnica
└── README.md
```

---

## 📷 Capturas de pantalla



---

## 🚀 Cómo ejecutar el proyecto

### Frontend

```bash
cd frontend
npm install
npm run dev
# http://localhost:3000
```

### Backend (todos los servicios con Docker)

```bash
cd backend
docker-compose up --build
# usuarios: http://localhost:3001
# pedidos:  http://localhost:3002
# pagos:    http://localhost:3003
```

### Backend individual (sin Docker)

```bash
cd backend/usuarios && npm install && npm start
cd backend/pedidos  && npm install && npm start
cd backend/pagos    && npm install && npm start
```

---

## 🔐 Cuentas de acceso (Frontend)

| Email | Contraseña | Rol |
|-------|-----------|-----|
| `admin@abc.com`   | `admin123` | Administrador (acceso total) |
| `usuario@abc.com` | `user123`  | Usuario (primeros 3 ítems del menú) |

---

## 📋 Endpoints de microservicios

### Usuarios Service (`:3001`)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/health` | Estado del servicio |
| GET | `/status` | Métricas del servicio |
| GET | `/usuarios` | Listar usuarios |
| GET | `/usuarios/:id` | Obtener usuario |
| POST | `/usuarios` | Crear usuario |
| DELETE | `/usuarios/:id` | Eliminar usuario |

### Pedidos Service (`:3002`)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/health` | Estado del servicio |
| GET | `/status` | Métricas del servicio |
| GET | `/pedidos` | Listar pedidos (filtros: ?estado=&usuarioId=) |
| GET | `/pedidos/:id` | Obtener pedido |
| POST | `/pedidos` | Crear pedido |
| PATCH | `/pedidos/:id/estado` | Actualizar estado |

### Pagos Service (`:3003`)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/health` | Estado del servicio |
| GET | `/status` | Métricas del servicio |
| GET | `/pagos` | Listar pagos |
| GET | `/pagos/:id` | Obtener pago |
| POST | `/pagos` | Procesar pago (90% aprobación simulada) |
| POST | `/pagos/:id/reembolso` | Reembolsar pago |

---

## 🧩 Decisiones técnicas

### Frontend
- **React 18**: SPA reactiva con Context API para estado global (auth + tema)
- **CSS puro**: sistema de variables CSS para theming dark/light sin dependencias externas
- **Roles implementados**: Administrador ve los 6 ítems del menú; Usuario solo los 3 primeros
- **Responsive**: diseño adaptable con CSS Grid/Flexbox para móvil, tablet y escritorio
- **API pública**: integración con [JSONPlaceholder](https://jsonplaceholder.typicode.com) para Posts, Usuarios, Álbumes y Tareas

### Backend
- **Node.js + Express**: framework ligero ideal para microservicios REST
- **Docker**: cada servicio tiene su propio Dockerfile, con healthcheck integrado
- **Datos simulados en memoria**: sin persistencia real (cumple requisito MVP)

### Bases de datos propuestas
| Servicio | Motor | Justificación |
|----------|-------|---------------|
| Usuarios | MongoDB | Esquema flexible para perfiles |
| Pedidos | PostgreSQL | Integridad referencial entre entidades |
| Pagos | Redis + PostgreSQL | Cache para sesiones + ACID para transacciones |

---

## 🌐 API Pública utilizada

- **URL**: https://jsonplaceholder.typicode.com
- **Recursos consumidos**: `/posts`, `/users`, `/albums`, `/todos`
- **Uso**: Vista "API Explorer" en el panel de administración

---

## 🖼️ Capturas del Frontend

> *(Agregar capturas luego de ejecutar el proyecto localmente)*

| Vista | Descripción |
|-------|-------------|
| Login | Formulario con validación y selector de modo oscuro/claro |
| Dashboard | KPIs, pedidos recientes y estado de microservicios |
| Usuarios | Tabla con filtros y acciones de activar/desactivar |
| Pedidos | Lista filtrable por estado con totales |
| Pagos | Tabla de transacciones con estadísticas (solo Admin) |
| API Explorer | Datos en tiempo real desde JSONPlaceholder |

---

## 🛠️ Tecnologías utilizadas

| Área | Tecnología |
|------|-----------|
| Frontend | React 18, Vite 6, CSS puro, Context API |
| Backend | Node.js 18, Express 4 |
| Contenedores | Docker, Docker Compose |
| API Pública | JSONPlaceholder |
| Fuentes | Google Fonts (Syne + DM Sans) |

---

*Prueba técnica — Empresa ficticia ABC · Migración a microservicios*
