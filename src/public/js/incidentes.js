let editandoIncidente = null;

async function renderIncidentes() {
    const container = document.getElementById('pageContent');
    cargando(container, 'Cargando incidentes...');
    try {
        const [incidentes, tipos, usuarios] = await Promise.all([
            API.get('/api/incidentes?todos=true'),
            API.get('/api/tipos-incidente'),
            API.get('/api/usuarios')
        ]);
        container.innerHTML = `
            <div class="page-header">
                <h1>Incidentes</h1>
                <div style="display:flex;gap:10px">
                    <button class="btn-refresh btn-primary" onclick="renderIncidentes()">&#8635; Refrescar</button>
                    <button class="btn-primary" onclick="mostrarFormIncidente()">+ Nuevo Incidente</button>
                </div>
            </div>
            <div class="search-bar">
                <input type="text" id="buscarIncidente" placeholder="Buscar por titulo..." oninput="filtrarIncidentes()">
                <select id="filtroEstado" onchange="filtrarIncidentes()">
                    <option value="">Todos los estados</option>
                    <option value="Abierto">Abierto</option>
                    <option value="En Proceso">En Proceso</option>
                    <option value="Cerrado">Cerrado</option>
                </select>
                <select id="filtroPrioridad" onchange="filtrarIncidentes()">
                    <option value="">Todas las prioridades</option>
                    <option value="Alta">Alta</option>
                    <option value="Media">Media</option>
                    <option value="Baja">Baja</option>
                </select>
            </div>
            <div class="table-container">
                <table id="tablaIncidentes">
                    <thead><tr>
                        <th class="sortable" onclick="ordenarTabla('tablaIncidentes', this, 'numero')">ID</th>
                        <th class="sortable" onclick="ordenarTabla('tablaIncidentes', this)">Titulo</th>
                        <th class="sortable" onclick="ordenarTabla('tablaIncidentes', this)">Tipo</th>
                        <th class="sortable" onclick="ordenarTabla('tablaIncidentes', this)">Usuario</th>
                        <th class="sortable" onclick="ordenarTabla('tablaIncidentes', this)">Riesgo</th>
                        <th class="sortable" onclick="ordenarTabla('tablaIncidentes', this)">Estado</th>
                        <th class="sortable" onclick="ordenarTabla('tablaIncidentes', this)">Prioridad</th>
                        <th class="sortable" onclick="ordenarTabla('tablaIncidentes', this)">Fecha</th>
                        <th>Acciones</th>
                    </tr></thead>
                    <tbody id="tablaIncidentesBody">
                        ${incidentes.map(i => `
                            <tr>
                                <td>${i.id_incidente}</td>
                                <td>${i.titulo}</td>
                                <td>${i.tipo_incidente}</td>
                                <td>${i.nombre} ${i.apellido}</td>
                                <td><span class="badge badge-${i.nivel_riesgo === 'Critico' ? 'danger' : i.nivel_riesgo === 'Alto' ? 'danger' : i.nivel_riesgo === 'Medio' ? 'warning' : 'info'}">${i.nivel_riesgo}</span></td>
                                <td><span class="badge badge-${i.estado === 'Cerrado' ? 'success' : i.estado === 'En Proceso' ? 'warning' : 'danger'}">${i.estado}</span></td>
                                <td><span class="badge badge-${i.prioridad === 'Alta' ? 'danger' : i.prioridad === 'Media' ? 'warning' : 'info'}">${i.prioridad}</span></td>
                                <td>${new Date(i.fecha_reporte).toLocaleDateString()}</td>
                                <td class="acciones">
                                    <button class="btn-view" onclick="verIncidente(${i.id_incidente})">Ver</button>
                                    <button class="btn-edit" onclick="editarIncidente(${i.id_incidente})">Editar</button>
                                    <button class="btn-delete" onclick="eliminarIncidente(${i.id_incidente})">Eliminar</button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
            <div id="modalIncidente" class="modal-overlay hidden">
                <div class="modal">
                    <h2 id="tituloModalIncidente">Nuevo Incidente<button class="modal-close" onclick="cerrarModal('modalIncidente')">&times;</button></h2>
                    <div class="form-group">
                        <label>Titulo</label>
                        <input type="text" id="iTitulo">
                    </div>
                    <div class="form-group">
                        <label>Descripcion</label>
                        <textarea id="iDescripcion"></textarea>
                    </div>
                    <div class="form-group">
                        <label>Tipo de Incidente</label>
                        <select id="iTipo">${tipos.map(t => `<option value="${t.id_tipo}">${t.nombre}</option>`).join('')}</select>
                    </div>
                    <div class="form-group">
                        <label>Usuario</label>
                        <select id="iUsuario">${usuarios.map(u => `<option value="${u.id_usuario}">${u.nombre} ${u.apellido}</option>`).join('')}</select>
                    </div>
                    <div class="form-group">
                        <label>Nivel de Riesgo</label>
                        <select id="iNivelRiesgo">
                            <option value="Bajo">Bajo</option>
                            <option value="Medio" selected>Medio</option>
                            <option value="Alto">Alto</option>
                            <option value="Critico">Critico</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Prioridad</label>
                        <select id="iPrioridad">
                            <option value="Baja">Baja</option>
                            <option value="Media" selected>Media</option>
                            <option value="Alta">Alta</option>
                        </select>
                    </div>
                    <div class="form-group" id="campoEstadoIncidente" style="display:none">
                        <label>Estado</label>
                        <select id="iEstado">
                            <option value="Abierto">Abierto</option>
                            <option value="En Proceso">En Proceso</option>
                            <option value="Cerrado">Cerrado</option>
                        </select>
                    </div>
                    <div class="modal-actions">
                        <button class="btn-secondary" onclick="cerrarModal('modalIncidente')">Cancelar</button>
                        <button class="btn-primary" id="btnGuardarIncidente" onclick="guardarIncidente()">Guardar</button>
                    </div>
                </div>
            </div>
            <div id="modalDetalleIncidente" class="modal-overlay hidden">
                <div class="modal modal-wide" id="detalleIncidenteContenido"></div>
            </div>
        `;
    } catch (e) {
        container.innerHTML = `<div class="error">Error: ${e.message}</div>`;
    }
}

function filtrarIncidentes() {
    const texto = document.getElementById('buscarIncidente').value.toLowerCase();
    const estado = document.getElementById('filtroEstado').value;
    const prioridad = document.getElementById('filtroPrioridad').value;
    document.querySelectorAll('#tablaIncidentesBody tr').forEach(tr => {
        const tds = tr.querySelectorAll('td');
        const cumpleTexto = tds[1]?.textContent.toLowerCase().includes(texto);
        const cumpleEstado = !estado || tds[5]?.textContent === estado;
        const cumplePri = !prioridad || tds[6]?.textContent === prioridad;
        tr.style.display = cumpleTexto && cumpleEstado && cumplePri ? '' : 'none';
    });
}

function mostrarFormIncidente(data) {
    editandoIncidente = data || null;
    document.getElementById('tituloModalIncidente').textContent = data ? 'Editar Incidente' : 'Nuevo Incidente';
    document.getElementById('iTitulo').value = data ? data.titulo : '';
    document.getElementById('iDescripcion').value = data ? data.descripcion : '';
    document.getElementById('iTipo').value = data ? data.id_tipo : '';
    document.getElementById('iUsuario').value = data ? data.id_usuario : '';
    document.getElementById('iNivelRiesgo').value = data ? data.nivel_riesgo : 'Medio';
    document.getElementById('iPrioridad').value = data ? data.prioridad : 'Media';
    document.getElementById('campoEstadoIncidente').style.display = data ? '' : 'none';
    if (data) document.getElementById('iEstado').value = data.estado;
    abrirModal('modalIncidente');
}

async function editarIncidente(id) {
    try {
        const i = await API.get(`/api/incidentes/${id}`);
        mostrarFormIncidente(i);
    } catch (e) { toast('Error al cargar incidente', 'error'); }
}

async function verIncidente(id) {
    const contenedor = document.getElementById('detalleIncidenteContenido');
    contenedor.innerHTML = `<div class="loader-wrapper"><div class="spinner"></div><p>Cargando detalle...</p></div>`;
    abrirModal('modalDetalleIncidente');
    try {
        const i = await API.get(`/api/incidentes/${id}`);
        const badge = cls => `<span class="badge badge-${cls}">`;
        contenedor.innerHTML = `
            <h2>Detalle del Incidente #${i.id_incidente}<button class="modal-close" onclick="cerrarModal('modalDetalleIncidente')">&times;</button></h2>
            <div class="detalle-grid">
                <div class="campo full"><span class="label">Titulo</span><span class="valor">${i.titulo}</span></div>
                <div class="campo full"><span class="label">Descripcion</span><span class="valor">${i.descripcion || '-'}</span></div>
                <div class="campo"><span class="label">Tipo</span><span class="valor">${i.tipo_incidente_nombre || '-'}</span></div>
                <div class="campo"><span class="label">Reportado por</span><span class="valor">${i.usuario_nombre || '-'}</span></div>
                <div class="campo"><span class="label">Nivel de riesgo</span><span class="valor">${badge(i.nivel_riesgo === 'Critico' || i.nivel_riesgo === 'Alto' ? 'danger' : i.nivel_riesgo === 'Medio' ? 'warning' : 'info')}${i.nivel_riesgo}</span></div>
                <div class="campo"><span class="label">Prioridad</span><span class="valor">${badge(i.prioridad === 'Alta' ? 'danger' : i.prioridad === 'Media' ? 'warning' : 'info')}${i.prioridad}</span></div>
                <div class="campo"><span class="label">Estado</span><span class="valor">${badge(i.estado === 'Cerrado' ? 'success' : i.estado === 'En Proceso' ? 'warning' : 'danger')}${i.estado}</span></div>
                <div class="campo"><span class="label">Fecha de reporte</span><span class="valor">${new Date(i.fecha_reporte).toLocaleString()}</span></div>
            </div>
            <h3 class="detalle-subtitulo">Alertas asociadas (${i.alertas.length})</h3>
            ${i.alertas.length
                ? `<div class="table-container"><table><thead><tr><th>ID</th><th>Tipo</th><th>Estado</th><th>Generacion</th></tr></thead>
                   <tbody>${i.alertas.map(a => `<tr><td>${a.id_alerta}</td><td>${a.tipo}</td><td><span class="badge badge-${a.estado === 'Atendida' ? 'success' : 'danger'}">${a.estado}</span></td><td>${new Date(a.fecha_generacion).toLocaleString()}</td></tr>`).join('')}</tbody></table></div>`
                : '<p class="detalle-vacio">Sin alertas registradas.</p>'}
            <h3 class="detalle-subtitulo">Reportes asociados (${i.reportes.length})</h3>
            ${i.reportes.length
                ? `<div class="table-container"><table><thead><tr><th>ID</th><th>Titulo</th><th>Formato</th><th>Estado</th></tr></thead>
                   <tbody>${i.reportes.map(r => `<tr><td>${r.id_reporte}</td><td>${r.titulo}</td><td><span class="badge badge-info">${r.formato}</span></td><td><span class="badge badge-secondary">${r.estado}</span></td></tr>`).join('')}</tbody></table></div>`
                : '<p class="detalle-vacio">Sin reportes registrados.</p>'}
            <div class="modal-actions">
                <button class="btn-secondary" onclick="cerrarModal('modalDetalleIncidente')">Cerrar</button>
            </div>
        `;
    } catch (e) {
        contenedor.innerHTML = `<h2>Detalle<button class="modal-close" onclick="cerrarModal('modalDetalleIncidente')">&times;</button></h2><div class="error">Error: ${e.message}</div>`;
    }
}

async function guardarIncidente() {
    const data = {
        titulo: document.getElementById('iTitulo').value,
        descripcion: document.getElementById('iDescripcion').value,
        id_tipo: parseInt(document.getElementById('iTipo').value),
        id_usuario: parseInt(document.getElementById('iUsuario').value),
        nivel_riesgo: document.getElementById('iNivelRiesgo').value,
        prioridad: document.getElementById('iPrioridad').value
    };
    if (editandoIncidente) {
        data.estado = document.getElementById('iEstado').value;
    }
    const btn = document.getElementById('btnGuardarIncidente');
    deshabilitarBoton(btn, 'Guardando...');
    try {
        if (editandoIncidente) {
            await API.put(`/api/incidentes/${editandoIncidente.id_incidente}`, data);
        } else {
            await API.post('/api/incidentes', data);
        }
        cerrarModal('modalIncidente');
        toast(editandoIncidente ? 'Incidente actualizado correctamente' : 'Incidente creado correctamente');
        renderIncidentes();
    } catch (e) {
        toast('Error: ' + e.message, 'error');
        habilitarBoton(btn);
    }
}

function eliminarIncidente(id) {
    confirmar('¿Seguro que deseas eliminar este incidente?', async () => {
        try {
            await API.delete(`/api/incidentes/${id}`);
            toast('Incidente eliminado');
            renderIncidentes();
        } catch (e) { toast('Error: ' + e.message, 'error'); }
    });
}
