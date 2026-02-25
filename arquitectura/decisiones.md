# Decisiones de Arquitectura · ABC Platform

## 1. Microservicios definidos

| Servicio | Puerto | Responsabilidad |
|----------|--------|-----------------|
| **usuarios-service** | 3001 | Gestión de identidad, autenticación, roles |
| **pedidos-service**  | 3002 | Ciclo de vida del pedido, estados, historial |
| **pagos-service**    | 3003 | Procesamiento de pagos, reembolsos, conciliación |

---

## 2. Modelo de comunicación

- **Síncrono (REST)**: comunicación entre frontend y servicios vía API Gateway (Nginx).
  - Elegido por su simplicidad y por ser estándar en MVPs.
- **Asíncrono (Mensajería)**: propuesto con RabbitMQ o Kafka para Fase 2.
  - Evento `pago.aprobado` → dispara actualización en Pedidos.
  - Desacopla los servicios para mayor resiliencia.

---

## 3. Bases de datos por servicio

### Usuarios → MongoDB
- Justificación: esquema flexible para perfiles con campos variables (preferencias, roles custom).
- Escalamiento horizontal sencillo.

### Pedidos → PostgreSQL
- Justificación: relaciones entre usuarios, productos y estados requieren integridad referencial.
- Soporte robusto de consultas complejas (JOIN, filtros por estado).

### Pagos → Redis (caché) + PostgreSQL (persistencia)
- Justificación: los pagos requieren consistencia ACID (PostgreSQL).
- Redis para sesiones de pago en curso y prevención de duplicados.

---

## 4. Justificación stack

| Tecnología | Decisión |
|------------|----------|
| Node.js + Express | Ligero, ideal para APIs REST de microservicios |
| React 18 + Vite 6 | Vite ofrece HMR instantáneo y builds optimizados con esbuild |
| Docker + Compose | Portabilidad y aislamiento por servicio |
| Nginx | API Gateway/reverse proxy sin overhead |
