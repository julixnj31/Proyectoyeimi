let editandoEmpresa = null;

async function renderEmpresas() {
    const container = document.getElementById('pageContent');
    container.innerHTML = `<div style="text-align:center;padding:40px"><h2>Cargando...</h2></div>`;
    try {
        const empresas = await API.get('/api/empresas');
        container.innerHTML = `
            <div class="page-header">
                <h1>Empresas</h1>
                <button class="btn-primary" onclick="mostrarFormEmpresa()">+ Nueva Empresa</button>
            </div>
            <div class="search-bar">
                <input type="text" id="buscarEmpresa" placeholder="Buscar por nombre o NIT..." oninput="filtrarEmpresas()">
            </div>
            <div class="table-container">
                <table>
                    <thead><tr>
                        <th>NIT</th><th>Nombre</th><th>Direccion</th><th>Ciudad</th><th>Telefono</th><th>Correo</th><th>Estado</th><th>Acciones</th>
                    </tr></thead>
                    <tbody id="tablaEmpresas">
                        ${empresas.map(e => `
                            <tr>
                                <td>${e.nit}</td>
                                <td>${e.nombre}</td>
                                <td>${e.direccion || '-'}</td>
                                <td>${e.ciudad || '-'}</td>
                                <td>${e.telefono || '-'}</td>
                                <td>${e.correo || '-'}</td>
                                <td><span class="badge badge-${e.estado === 'Activa' ? 'success' : 'danger'}">${e.estado}</span></td>
                                <td class="acciones">
                                    <button class="btn-edit" onclick="editarEmpresa(${e.id_empresa})">Editar</button>
                                    <button class="btn-delete" onclick="eliminarEmpresa(${e.id_empresa})">Eliminar</button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
            <div id="modalEmpresa" class="modal-overlay hidden">
                <div class="modal">
                    <h2 id="tituloModalEmpresa">Nueva Empresa</h2>
                    <div class="form-group">
                        <label>Nombre</label>
                        <input type="text" id="eNombre">
                    </div>
                    <div class="form-group">
                        <label>NIT</label>
                        <input type="text" id="eNit">
                    </div>
                    <div class="form-group">
                        <label>Direccion</label>
                        <input type="text" id="eDireccion">
                    </div>
                    <div class="form-group">
                        <label>Ciudad</label>
                        <input type="text" id="eCiudad">
                    </div>
                    <div class="form-group">
                        <label>Telefono</label>
                        <input type="text" id="eTelefono">
                    </div>
                    <div class="form-group">
                        <label>Correo</label>
                        <input type="email" id="eCorreo">
                    </div>
                    <div class="form-group">
                        <label>Pagina Web</label>
                        <input type="text" id="ePaginaWeb">
                    </div>
                    <div class="form-group">
                        <label>Estado</label>
                        <select id="eEstado">
                            <option value="Activa">Activa</option>
                            <option value="Inactiva">Inactiva</option>
                        </select>
                    </div>
                    <div class="modal-actions">
                        <button class="btn-secondary" onclick="cerrarModal('modalEmpresa')">Cancelar</button>
                        <button class="btn-primary" onclick="guardarEmpresa()">Guardar</button>
                    </div>
                </div>
            </div>
        `;
    } catch (e) {
        container.innerHTML = `<div class="error">Error: ${e.message}</div>`;
    }
}

function filtrarEmpresas() {
    const texto = document.getElementById('buscarEmpresa').value.toLowerCase();
    document.querySelectorAll('#tablaEmpresas tr').forEach(tr => {
        tr.style.display = tr.textContent.toLowerCase().includes(texto) ? '' : 'none';
    });
}

function mostrarFormEmpresa(data) {
    editandoEmpresa = data || null;
    document.getElementById('tituloModalEmpresa').textContent = data ? 'Editar Empresa' : 'Nueva Empresa';
    document.getElementById('eNombre').value = data ? data.nombre : '';
    document.getElementById('eNit').value = data ? data.nit : '';
    document.getElementById('eDireccion').value = data ? data.direccion : '';
    document.getElementById('eCiudad').value = data ? data.ciudad : '';
    document.getElementById('eTelefono').value = data ? data.telefono : '';
    document.getElementById('eCorreo').value = data ? data.correo : '';
    document.getElementById('ePaginaWeb').value = data ? data.pagina_web : '';
    document.getElementById('eEstado').value = data ? data.estado : 'Activa';
    document.getElementById('modalEmpresa').classList.remove('hidden');
}

async function editarEmpresa(id) {
    try {
        const e = await API.get(`/api/empresas/${id}`);
        mostrarFormEmpresa(e);
    } catch (e) { alert('Error al cargar empresa'); }
}

async function guardarEmpresa() {
    const data = {
        nombre: document.getElementById('eNombre').value,
        nit: document.getElementById('eNit').value,
        direccion: document.getElementById('eDireccion').value,
        ciudad: document.getElementById('eCiudad').value,
        telefono: document.getElementById('eTelefono').value,
        correo: document.getElementById('eCorreo').value,
        pagina_web: document.getElementById('ePaginaWeb').value,
        estado: document.getElementById('eEstado').value
    };
    try {
        if (editandoEmpresa) {
            await API.put(`/api/empresas/${editandoEmpresa.id_empresa}`, data);
        } else {
            await API.post('/api/empresas', data);
        }
        cerrarModal('modalEmpresa');
        renderEmpresas();
    } catch (e) { alert('Error: ' + e.message); }
}

async function eliminarEmpresa(id) {
    if (!confirm('¿Eliminar esta empresa?')) return;
    try {
        await API.delete(`/api/empresas/${id}`);
        renderEmpresas();
    } catch (e) { alert('Error: ' + e.message); }
}