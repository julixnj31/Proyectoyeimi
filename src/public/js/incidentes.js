let editandoIncidente = null;

async function renderIncidentes() {
    const container = document.getElementById('pageContent');
    container.innerHTML = `<div style="text-align:center;padding:40px"><h2>Cargando...</h2></div>`;
    try {
        const [incidentes, tipos, usuarios] = await Promise.all([
            API.get('/api/incidentes?todos=true'),
            API.get('/api/tipos-incidente'),
            API.get('/api/usuarios')
        ]);
        container.innerHTML = `
            <div class="page-header">
                <h1>Incidentes</h1>
                <button class="btn-primary" onclick="mostrarFormIncidente()">+ Nuevo Incidente</button>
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
                <table>
                    <thead><tr>
                        <th>ID</th><th>Titulo</th><th>Tipo</th><th>Usuario</th><th>Riesgo</th><th>Estado</th><th>Prioridad</th><th>Fecha</th><th>Acciones</th>
                    </tr></thead>
                    <tbody id="tablaIncidentes">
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
                    <h2 id="tituloModalIncidente">Nuevo Incidente</h2>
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
                        <button class="btn-primary" onclick="guardarIncidente()">Guardar</button>
                    </div>
                </div>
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
    document.querySelectorAll('#tablaIncidentes tr').forEach(tr => {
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
    document.getElementById('modalIncidente').classList.remove('hidden');
}

async function editarIncidente(id) {
    try {
        const i = await API.get(`/api/incidentes/${id}`);
        mostrarFormIncidente(i);
    } catch (e) { alert('Error al cargar incidente'); }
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
    try {
        if (editandoIncidente) {
            await API.put(`/api/incidentes/${editandoIncidente.id_incidente}`, data);
        } else {
            await API.post('/api/incidentes', data);
        }
        cerrarModal('modalIncidente');
        renderIncidentes();
    } catch (e) { alert('Error: ' + e.message); }
}

async function eliminarIncidente(id) {
    if (!confirm('¿Eliminar este incidente?')) return;
    try {
        await API.delete(`/api/incidentes/${id}`);
        renderIncidentes();
    } catch (e) { alert('Error: ' + e.message); }
}