# Sistema de Gesti&#243;n de Seguridad Inform&#225;tica

Aplicaci&#243;n web full stack para la gesti&#243;n de incidentes de seguridad inform&#225;tica.
**Backend:** Node.js + Express + MySQL2
**Frontend:** JavaScript vanilla (SPA con sidebar)
**Autenticaci&#243;n:** JWT + bcryptjs

---

## Requisitos

- Node.js >= 18
- MySQL 8+ en localhost:3306
- Base de datos `seguridad_informatica` con tablas, vistas y procedimientos almacenados

---

## Instalaci&#243;n y ejecuci&#243;n

### 1. Clonar e instalar dependencias

```bash
npm install
```

### 2. Configurar variables de entorno

Editar el archivo `.env` con tus credenciales:

```
DB_HOST=localhost
DB_PORT=3306
DB_NAME=seguridad_informatica
DB_USER=root
DB_PASSWORD=tu_password
JWT_SECRET=seguridad_informatica_jwt_secret_2024
PORT=8080
```

### 3. Iniciar el servidor

**Modo desarrollo (con recarga autom&#225;tica):**
```bash
npm run dev
```

**Modo producci&#243;n:**
```bash
npm start
```

### 4. Abrir la aplicaci&#243;n

Ir a [http://localhost:8080](http://localhost:8080)

---

## Usuarios de prueba

| Correo | Contrase&#241;a | Rol |
|--------|----------------|-----|
| julian@sena.edu.co | 123456 | Administrador |
| laura@bancolombia.com | 123456 | Usuario |
| carlos@ecopetrol.com | 123456 | Usuario |
| andrea@claro.com.co | 123456 | Usuario |
| miguel@exito.com | 123456 | Usuario |
| sara@uis.edu.co | 123456 | Usuario |

---

## Estructura actual

```text
src/
├── config/database.js       # Pool MySQL
├── features/                # Una unidad por dominio: SQL, handlers y router
├── middleware/              # Autenticaci&#243;n y errores HTTP
├── public/                  # SPA est&#225;tica servida por Express
├── shared/                  # Validaci&#243;n y helpers HTTP
└── routes.js                # Registro central de rutas /api
```

La estructura anterior se conserva temporalmente fuera del flujo de ejecuci&#243;n en `.migration-backup/`, ignorada por Git. Se eliminar&#225; despu&#233;s de una prueba funcional completa contra MySQL.

---

## Estructura del proyecto (anterior a la refactorizaci&#243;n)

```
Proyectoyeimi/
&#9500;&#9472;&#9472; app.js                 # Configuraci&#243;n de Express (CORS, rutas, est&#225;ticos)
&#9500;&#9472;&#9472; server.js               # Punto de entrada, listener en puerto 8080
&#9500;&#9472;&#9472; package.json
&#9500;&#9472;&#9472; .env                     # Variables de entorno (no subir a git)
&#9500;&#9472;&#9472; .env.example
&#9500;&#9472;&#9472; src/
&#9474;   &#9500;&#9472;&#9472; config/
&#9474;   &#9474;   &#9492;&#9472;&#9472; database.js        # Pool de conexi&#243;n MySQL2
&#9474;   &#9500;&#9472;&#9472; models/              # Modelos con SQL directo (10 modelos)
&#9474;   &#9474;   &#9500;&#9472;&#9472; Usuario.js
&#9474;   &#9474;   &#9500;&#9472;&#9472; Empresa.js
&#9474;   &#9474;   &#9500;&#9472;&#9472; Incidente.js
&#9474;   &#9474;   &#9500;&#9472;&#9472; Alerta.js
&#9474;   &#9474;   &#9500;&#9472;&#9472; Reporte.js
&#9474;   &#9474;   &#9500;&#9472;&#9472; Auditoria.js
&#9474;   &#9474;   &#9500;&#9472;&#9472; Rol.js
&#9474;   &#9474;   &#9500;&#9472;&#9472; TipoIncidente.js
&#9474;   &#9474;   &#9500;&#9472;&#9472; Normativa.js
&#9474;   &#9474;   &#9492;&#9472;&#9472; Cumplimiento.js
&#9474;   &#9500;&#9472;&#9472; services/            # L&#243;gica de negocio
&#9474;   &#9474;   &#9500;&#9472;&#9472; authService.js
&#9474;   &#9474;   &#9492;&#9472;&#9472; dashboardService.js
&#9474;   &#9500;&#9472;&#9472; controllers/         # 12 controladores (HTTP handlers)
&#9474;   &#9500;&#9472;&#9472; routes/
&#9474;   &#9474;   &#9500;&#9472;&#9472; index.js           # Monta todas las rutas bajo /api
&#9474;   &#9474;   &#9500;&#9472;&#9472; authRoutes.js
&#9474;   &#9474;   &#9500;&#9472;&#9472; dashboardRoutes.js
&#9474;   &#9474;   &#9500;&#9472;&#9472; usuarioRoutes.js
&#9474;   &#9474;   &#9500;&#9472;&#9472; empresaRoutes.js
&#9474;   &#9474;   &#9500;&#9472;&#9472; incidenteRoutes.js
&#9474;   &#9474;   &#9500;&#9472;&#9472; alertaRoutes.js
&#9474;   &#9474;   &#9500;&#9472;&#9472; reporteRoutes.js
&#9474;   &#9474;   &#9500;&#9472;&#9472; rolesRoutes.js
&#9474;   &#9474;   &#9500;&#9472;&#9472; tipoIncidenteRoutes.js
&#9474;   &#9474;   &#9500;&#9472;&#9472; normativaRoutes.js
&#9474;   &#9474;   &#9500;&#9472;&#9472; cumplimientoRoutes.js
&#9474;   &#9474;   &#9492;&#9472;&#9472; auditoriaRoutes.js
&#9474;   &#9500;&#9472;&#9472; middlewares/
&#9474;   &#9474;   &#9500;&#9472;&#9472; auth.js             # Middleware JWT
&#9474;   &#9474;   &#9492;&#9472;&#9472; errorHandler.js
&#9474;   &#9500;&#9472;&#9472; utils/
&#9474;   &#9474;   &#9500;&#9472;&#9472; AppError.js
&#9474;   &#9474;   &#9492;&#9472;&#9472; validator.js
&#9474;   &#9492;&#9472;&#9472; webapp/              # Frontend SPA
&#9474;       &#9500;&#9472;&#9472; index.html           # Login + shell SPA con sidebar
&#9474;       &#9500;&#9472;&#9472; css/style.css
&#9474;       &#9492;&#9472;&#9472; js/
&#9474;           &#9500;&#9472;&#9472; api.js              # Wrapper fetch con manejo de JWT
&#9474;           &#9500;&#9472;&#9472; app.js              # Login/logout, navegaci&#243;n, estado global
&#9474;           &#9500;&#9472;&#9472; login.js
&#9474;           &#9500;&#9472;&#9472; dashboard.js        # Tarjetas m&#233;tricas + tabla incidentes recientes
&#9474;           &#9500;&#9472;&#9472; usuarios.js         # CRUD con filtro y modal
&#9474;           &#9500;&#9472;&#9472; empresas.js         # CRUD con ciudad, web, estado
&#9474;           &#9500;&#9472;&#9472; incidentes.js       # CRUD con nivel de riesgo
&#9474;           &#9500;&#9472;&#9472; alertas.js          # Listado, filtro, marcar como atendida
&#9474;           &#9500;&#9472;&#9472; reportes.js         # Listado + formulario de creaci&#243;n
&#9474;           &#9492;&#9472;&#9472; configuracion.js    # Roles, tipos, normativas, log auditor&#237;a
&#9492;&#9472;&#9472; node_modules/
```

---

## API Endpoints

Todas las rutas (excepto login) requieren header `Authorization: Bearer <token>`.

### Autenticaci&#243;n

| M&#233;todo | Ruta | Descripci&#243;n |
|----------|------|----------------|
| POST | `/api/login` | Iniciar sesi&#243;n (body: correo, password) |

### Dashboard

| M&#233;todo | Ruta | Descripci&#243;n |
|----------|------|----------------|
| GET | `/api/dashboard` | M&#233;tricas (total usuarios, empresas, incidentes, alertas activas) + incidentes recientes + distribuci&#243;n por estado |

### Usuarios

| M&#233;todo | Ruta | Descripci&#243;n |
|----------|------|----------------|
| GET | `/api/usuarios` | Listar todos |
| GET | `/api/usuarios/:id` | Obtener por ID |
| POST | `/api/usuarios` | Crear |
| PUT | `/api/usuarios/:id` | Actualizar |
| DELETE | `/api/usuarios/:id` | Eliminar |

### Empresas

| M&#233;todo | Ruta | Descripci&#243;n |
|----------|------|----------------|
| GET | `/api/empresas` | Listar todas |
| GET | `/api/empresas/:id` | Obtener por ID |
| POST | `/api/empresas` | Crear |
| PUT | `/api/empresas/:id` | Actualizar |
| DELETE | `/api/empresas/:id` | Eliminar |

### Incidentes

| M&#233;todo | Ruta | Descripci&#243;n |
|----------|------|----------------|
| GET | `/api/incidentes` | Listar todos |
| GET | `/api/incidentes/:id` | Obtener por ID |
| POST | `/api/incidentes` | Crear |
| PUT | `/api/incidentes/:id` | Actualizar |
| DELETE | `/api/incidentes/:id` | Eliminar |

### Alertas

| M&#233;todo | Ruta | Descripci&#243;n |
|----------|------|----------------|
| GET | `/api/alertas` | Listar todas |
| GET | `/api/alertas/:id` | Obtener por ID |
| PUT | `/api/alertas/:id/atender` | Marcar como atendida |

### Reportes

| M&#233;todo | Ruta | Descripci&#243;n |
|----------|------|----------------|
| GET | `/api/reportes` | Listar todos |
| GET | `/api/reportes/:id` | Obtener por ID |
| POST | `/api/reportes` | Crear |

### Roles, Tipos, Normativas, Cumplimiento, Auditor&#237;a

CRUD completo en:
- `/api/roles`
- `/api/tipos-incidente`
- `/api/normativas`
- `/api/cumplimientos`
- `/api/auditorias`

---

## C&#243;mo usar la aplicaci&#243;n

1. **Iniciar sesi&#243;n** con credenciales de prueba (arriba)
2. **Dashboard** - Vista general con tarjetas de m&#233;tricas y tabla de incidentes recientes
3. **Usuarios** - Administrar usuarios del sistema (crear, editar, eliminar, filtrar por nombre o rol)
4. **Empresas** - Gestionar empresas registradas
5. **Incidentes** - Registrar y dar seguimiento a incidentes con nivel de riesgo (Bajo/Medio/Alto/Cr&#237;tico)
6. **Alertas** - Ver alertas activas y marcarlas como atendidas
7. **Reportes** - Generar reportes con t&#237;tulo, formato y observaciones
8. **Configuraci&#243;n** - Administrar roles, tipos de incidente, normativas y ver log de auditor&#237;a

---

## Base de datos

La aplicaci&#243;n se conecta a la base de datos `seguridad_informatica` ya existente. No modifica su estructura.

### Tablas principales
- `usuarios`, `empresas`, `incidentes`, `alertas`, `reportes`
- `roles`, `tipos_incidente`, `normativas`, `auditorias`, `cumplimiento_normativas`

### Vistas
- `vw_alertas_activas`
- `vw_incidentes`
- `vw_reportes`

### Procedimientos almacenados
- `sp_buscar_usuario`
- `sp_incidentes_criticos`
- `sp_listar_incidentes`
