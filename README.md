# Sistema de Gesti&#243;n de Seguridad Inform&#225;tica

Aplicaci&#243;n web full stack para la gesti&#243;n de incidentes de seguridad inform&#225;tica.
**Backend:** Node.js + Express + MySQL2
**Frontend:** JavaScript vanilla (SPA con sidebar)
**Autenticaci&#243;n:** JWT + bcryptjs

---

## Arquitectura (una sola base de datos)

```
Frontend (HTML + CSS + JS vanilla)
        |
        | fetch()  ->  http://localhost:8080
        v
API REST (Node.js + Express)
        |
        | mysql2 (pool de conexiones)
        v
MySQL  ->  127.0.0.1:3307  ->  base de datos: seguridad_informatica
        ^
        |
MySQL Workbench (misma instancia: 127.0.0.1:3307)
```

La aplicaci&#243;n web y MySQL Workbench consultan **la misma instancia de MySQL**:
lo que creas/editas/eliminas en la web queda guardado en la base de datos y lo
ves inmediatamente en Workbench (y al rev&#233;s).

| Componente | Host | Puerto |
|---|---|---|
| Aplicaci&#243;n web (Node.js) | http://localhost | 8080 |
| MySQL del proyecto | 127.0.0.1 | 3307 |
| Base de datos | seguridad_informatica | - |

---

## Requisitos

- Node.js >= 18
- MySQL 8+ (la base de datos del proyecto viene incluida en la carpeta `db/`, se conecta en el puerto 3307)
- Base de datos `seguridad_informatica` con tablas, vistas y procedimientos almacenados

---

## Base de datos incluida (recomendado)

La base de datos del proyecto est&#225; en `db/mysql-data/` y se levanta sin
necesidad de administrador ni del MySQL de Windows (3306).

### C&#243;mo iniciar todo (un clic)

1. Doble clic en:
   ```
   db/iniciar-proyecto.bat
   ```
   Ese archivo inicia MySQL del proyecto (puerto 3307) y luego ejecuta
   `npm run dev` (Node.js en el puerto 8080).

2. Abrir la aplicaci&#243;n en [http://localhost:8080](http://localhost:8080)

### C&#243;mo iniciar manualmente (por partes)

1. Iniciar MySQL del proyecto (doble clic, dejar la ventana abierta):
   ```
   db/iniciar-db.bat
   ```
2. Iniciar Node.js en otra terminal:
   ```bash
   npm run dev
   ```
3. Abrir [http://localhost:8080](http://localhost:8080)

> Todo cambio que hagas en la aplicaci&#243;n se guarda en esta base (3307) y lo
> puedes ver en Workbench al instante.

**Opci&#243;n con MySQL de Windows (3306):** si prefieres usar el servicio normal,
carga `db/schema.sql` en tu instancia y cambia `.env` a `DB_PORT=3306` con tu
contrase&#241;a. El proyecto queda configurado por defecto para la base incluida (3307).

## Instalaci&#243;n y ejecuci&#243;n

### 1. Clonar e instalar dependencias

```bash
npm install
```

### 2. Configurar variables de entorno

Editar el archivo `.env` con tus credenciales:

```
DB_HOST=127.0.0.1
DB_PORT=3307
DB_NAME=seguridad_informatica
DB_USER=root
DB_PASSWORD=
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

## C&#243;mo conectar MySQL Workbench (a la MISMA base)

MySQL Workbench debe apuntar a la instancia del proyecto (3307), no a la de Windows (3306).

1. Abrir MySQL Workbench y pulsar el bot&#243;n **`+`** junto a "MySQL Connections".
2. Configurar la conexi&#243;n:
   - **Connection Name:** `Proyecto 3307`
   - **Hostname:** `127.0.0.1`
   - **Port:** `3307`
   - **Username:** `root`
   - **Password:** dejar vac&#237;a (y guardar)
3. Pulsar **OK** y luego **Test Connection** (debe decir *Connection succeeded*).
4. Doble clic en la conexi&#243;n y seleccionar la base `seguridad_informatica`.

Tambi&#233;n puedes consultar desde la consola con el acceso directo:
```
db/consultar-db.bat
```

## C&#243;mo comprobar la conexi&#243;n (sincronizaci&#243;n web &#8596; MySQL)

Ejecuta en MySQL Workbench (conexi&#243;n `Proyecto 3307`):

```sql
USE seguridad_informatica;

SELECT * FROM usuarios;
SELECT * FROM empresas;
SELECT * FROM incidentes;
SELECT * FROM alertas;
SELECT * FROM reportes;
```

**Comprobar que los cambios de la web aparecen en MySQL:**
1. En la aplicaci&#243;n (http://localhost:8080), crear una empresa en **Empresas**.
2. En Workbench ejecutar `SELECT * FROM empresas ORDER BY id_empresa DESC;` → debe aparecer.
3. Editarla en la web y volver a ejecutar el `SELECT` → debe mostrar el cambio.
4. Eliminarla en la web y ejecutar `SELECT * FROM empresas WHERE id_empresa = X;` → debe dar 0 registros.

**Comprobar que los cambios de MySQL aparecen en la web:**
1. En Workbench ejecutar `UPDATE empresas SET nombre = 'Cambio desde MySQL' WHERE id_empresa = X;`.
2. En la aplicaci&#243;n ir a **Empresas** y pulsar **Refrescar** → debe aparecer "Cambio desde MySQL".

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

La estructura modular actual es la descrita arriba: cada dominio en `src/features/`, con `config`, `middleware`, `shared` y `routes.js` como soporte. No quedan restos de arquitecturas anteriores.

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
2. **Dashboard** - Gr&#225;ficas interactivas por estado, riesgo y prioridad, bot&#243;n Refrescar y actualizaci&#243;n autom&#225;tica cada 30s
3. **Usuarios / Empresas / Incidentes / Alertas / Reportes** - Tablas ordenables (clic en el encabezado), b&#250;squeda, bot&#243;n Refrescar, modales con confirmaci&#243;n, cargadores y notificaciones (toasts)
4. **Incidentes** - Bot&#243;n **Ver** en cada fila para ver el detalle completo con sus alertas y reportes asociados
5. **Configuraci&#243;n** - Roles, tipos de incidente, normativas y log de auditor&#237;a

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
