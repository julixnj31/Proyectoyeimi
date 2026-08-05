let editandoUsuario = null;

async function renderUsuarios() {
    const container = document.getElementById('pageContent');
    cargando(container, 'Cargando usuarios...');
    try {
        const [usuarios, roles] = await Promise.all([
            API.get('/api/usuarios'),
            API.get('/api/roles')
        ]);
        container.innerHTML = `
            <div class="page-header">
                <h1>Usuarios</h1>
                <div style="display:flex;gap:10px">
                    <button class="btn-refresh btn-primary" onclick="renderUsuarios()">&#8635; Refrescar</button>
                    <button class="btn-primary" onclick="mostrarFormUsuario()">+ Nuevo Usuario</button>
                </div>
            </div>
            <div class="search-bar">
                <input type="text" id="buscarUsuario" placeholder="Buscar por nombre o documento..." oninput="filtrarUsuarios()">
                <select id="filtroRolUsuario" onchange="filtrarUsuarios()">
                    <option value="">Todos los roles</option>
                    ${roles.map(r => `<option value="${r.nombre}">${r.nombre}</option>`).join('')}
                </select>
            </div>
            <div class="table-container">
                <table id="tablaUsuarios">
                    <thead><tr>
                        <th class="sortable" onclick="ordenarTabla('tablaUsuarios', this, 'numero')">Documento</th>
                        <th class="sortable" onclick="ordenarTabla('tablaUsuarios', this)">Nombre</th>
                        <th class="sortable" onclick="ordenarTabla('tablaUsuarios', this)">Correo</th>
                        <th class="sortable" onclick="ordenarTabla('tablaUsuarios', this)">Rol</th>
                        <th class="sortable" onclick="ordenarTabla('tablaUsuarios', this)">Empresa</th>
                        <th class="sortable" onclick="ordenarTabla('tablaUsuarios', this)">Estado</th>
                        <th>Acciones</th>
                    </tr></thead>
                    <tbody id="tablaUsuariosBody">
                        ${usuarios.map(u => `
                            <tr>
                                <td>${u.documento}</td>
                                <td>${u.nombre} ${u.apellido}</td>
                                <td>${u.correo}</td>
                                <td>${u.rol}</td>
                                <td>${u.empresa || '-'}</td>
                                <td><span class="badge badge-${u.estado === 'Activo' ? 'success' : 'danger'}">${u.estado}</span></td>
                                <td class="acciones">
                                    <button class="btn-edit" onclick="editarUsuario(${u.id_usuario})">Editar</button>
                                    <button class="btn-delete" onclick="eliminarUsuario(${u.id_usuario})">Eliminar</button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
            <div id="modalUsuario" class="modal-overlay hidden">
                <div class="modal">
                    <h2 id="tituloModalUsuario">Nuevo Usuario<button class="modal-close" onclick="cerrarModal('modalUsuario')">&times;</button></h2>
                    <div class="form-group">
                        <label>Nombre</label>
                        <input type="text" id="uNombre">
                    </div>
                    <div class="form-group">
                        <label>Apellido</label>
                        <input type="text" id="uApellido">
                    </div>
                    <div class="form-group">
                        <label>Documento</label>
                        <input type="text" id="uDocumento">
                    </div>
                    <div class="form-group">
                        <label>Correo</label>
                        <input type="email" id="uCorreo">
                    </div>
                    <div class="form-group">
                        <label>Telefono</label>
                        <input type="text" id="uTelefono">
                    </div>
                    <div class="form-group">
                        <label>Rol</label>
                        <select id="uRol">${roles.map(r => `<option value="${r.id_rol}">${r.nombre}</option>`).join('')}</select>
                    </div>
                    <div class="form-group">
                        <label>Empresa</label>
                        <select id="uEmpresa"><option value="">Sin empresa</option></select>
                    </div>
                    <div class="form-group" id="campoPassword">
                        <label>Contrasena</label>
                        <input type="password" id="uPassword">
                    </div>
                    <div class="form-group">
                        <label>Estado</label>
                        <select id="uEstado">
                            <option value="Activo">Activo</option>
                            <option value="Inactivo">Inactivo</option>
                        </select>
                    </div>
                    <div class="modal-actions">
                        <button class="btn-secondary" onclick="cerrarModal('modalUsuario')">Cancelar</button>
                        <button class="btn-primary" id="btnGuardarUsuario" onclick="guardarUsuario()">Guardar</button>
                    </div>
                </div>
            </div>
        `;
        cargarEmpresasSelect('uEmpresa');
    } catch (e) {
        container.innerHTML = `<div class="error">Error: ${e.message}</div>`;
    }
}

function filtrarUsuarios() {
    const texto = document.getElementById('buscarUsuario').value.toLowerCase();
    const rol = document.getElementById('filtroRolUsuario').value;
    document.querySelectorAll('#tablaUsuariosBody tr').forEach(tr => {
        const t = tr.textContent.toLowerCase();
        const visible = t.includes(texto) && (!rol || t.includes(rol.toLowerCase()));
        tr.style.display = visible ? '' : 'none';
    });
}

async function cargarEmpresasSelect(id) {
    try {
        const empresas = await API.get('/api/empresas');
        const sel = document.getElementById(id);
        if (!sel) return;
        empresas.forEach(e => {
            const opt = document.createElement('option');
            opt.value = e.id_empresa;
            opt.textContent = e.nombre;
            sel.appendChild(opt);
        });
    } catch (e) {}
}

function mostrarFormUsuario(data) {
    editandoUsuario = data || null;
    document.getElementById('tituloModalUsuario').textContent = data ? 'Editar Usuario' : 'Nuevo Usuario';
    document.getElementById('uNombre').value = data ? data.nombre : '';
    document.getElementById('uApellido').value = data ? data.apellido : '';
    document.getElementById('uDocumento').value = data ? data.documento : '';
    document.getElementById('uCorreo').value = data ? data.correo : '';
    document.getElementById('uTelefono').value = data ? data.telefono : '';
    document.getElementById('uRol').value = data ? data.id_rol : '';
    document.getElementById('uEstado').value = data ? data.estado : 'Activo';
    document.getElementById('campoPassword').style.display = data ? 'none' : '';
    abrirModal('modalUsuario');
}

async function editarUsuario(id) {
    try {
        const u = await API.get(`/api/usuarios/${id}`);
        mostrarFormUsuario(u);
    } catch (e) { toast('Error al cargar usuario', 'error'); }
}

async function guardarUsuario() {
    const data = {
        nombre: document.getElementById('uNombre').value,
        apellido: document.getElementById('uApellido').value,
        documento: document.getElementById('uDocumento').value,
        correo: document.getElementById('uCorreo').value,
        telefono: document.getElementById('uTelefono').value,
        id_rol: parseInt(document.getElementById('uRol').value),
        id_empresa: document.getElementById('uEmpresa').value || null,
        estado: document.getElementById('uEstado').value
    };
    if (!editandoUsuario) data.password = document.getElementById('uPassword').value;
    const btn = document.getElementById('btnGuardarUsuario');
    deshabilitarBoton(btn, 'Guardando...');
    try {
        if (editandoUsuario) {
            await API.put(`/api/usuarios/${editandoUsuario.id_usuario}`, data);
        } else {
            await API.post('/api/usuarios', data);
        }
        cerrarModal('modalUsuario');
        toast(editandoUsuario ? 'Usuario actualizado correctamente' : 'Usuario creado correctamente');
        renderUsuarios();
    } catch (e) {
        toast('Error: ' + e.message, 'error');
        habilitarBoton(btn);
    }
}

function eliminarUsuario(id) {
    confirmar('¿Seguro que deseas eliminar este usuario?', async () => {
        try {
            await API.delete(`/api/usuarios/${id}`);
            toast('Usuario eliminado');
            renderUsuarios();
        } catch (e) { toast('Error: ' + e.message, 'error'); }
    });
}
