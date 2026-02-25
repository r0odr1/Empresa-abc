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

### 💻 Desktop

<img width="1913" height="897" alt="Captura de pantalla 2026-02-25 105615" src="https://github.com/user-attachments/assets/52a66e40-d224-4402-9052-4d0bb893e0ee" />

<img width="1912" height="902" alt="Captura de pantalla 2026-02-24 144946" src="https://github.com/user-attachments/assets/455e8953-2686-4c46-bd80-ca76273749cd" />

<img width="1910" height="900" alt="Captura de pantalla 2026-02-24 145003" src="https://github.com/user-attachments/assets/040fcfed-bdb5-4ed6-9a30-93ae3708a627" />

<img width="1911" height="897" alt="Captura de pantalla 2026-02-24 145023" src="https://github.com/user-attachments/assets/53ed9114-f776-46a3-aabe-fb214ff8a4f9" />

<img width="1914" height="901" alt="Captura de pantalla 2026-02-24 145032" src="https://github.com/user-attachments/assets/0fe64ae5-8ad3-4e15-96fa-04c4b47a6195" />

<img width="1917" height="898" alt="Captura de pantalla 2026-02-24 145048" src="https://github.com/user-attachments/assets/d335b521-ea06-419d-85a5-05e3046c6e20" />

<img width="1913" height="906" alt="Captura de pantalla 2026-02-24 145112" src="https://github.com/user-attachments/assets/5377fc8b-9a62-48a4-bccc-274d4c4179f9" />

<img width="1916" height="909" alt="Captura de pantalla 2026-02-24 145138" src="https://github.com/user-attachments/assets/570cd6f4-bf5d-47cb-bae5-b39c8fdc2224" />

<img width="1907" height="902" alt="Captura de pantalla 2026-02-24 145158" src="https://github.com/user-attachments/assets/44e8bc19-6e3e-46bb-b7ff-f53b7c9b1703" />

<img width="1914" height="906" alt="Captura de pantalla 2026-02-24 145226" src="https://github.com/user-attachments/assets/f6cba2f8-c4d5-4dcb-b2ea-97c27b13d8b1" />

<img width="1917" height="903" alt="Captura de pantalla 2026-02-24 145242" src="https://github.com/user-attachments/assets/50999689-5f16-4342-b3cb-b81e32bc357c" />

### 📱 Móvil

<img width="350" alt="iPhone-12-PRO-localhost" src="https://github.com/user-attachments/assets/eac81548-7d3a-41ae-acbd-6d99e401ec03" /> <img width="350" alt="iPhone-12-PRO-localhost (1)" src="https://github.com/user-attachments/assets/ca49ad0b-c2bf-45df-b793-39396ea784e3" /> <img width="350" alt="iPhone-12-PRO-localhost (2)" src="https://github.com/user-attachments/assets/c8b4c485-37de-4eca-b4aa-a180a07e7a60" /> <img width="350" alt="iPhone-12-PRO-localhost (3)" src="https://github.com/user-attachments/assets/e70f7f33-9319-4102-a7bf-0b2c1b046b7d" />

### 📟 Tablet

<img width="350" alt="iPad-Air-4-localhost" src="https://github.com/user-attachments/assets/ffec3c42-f817-4831-ba94-38e61ae9f46d" />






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
