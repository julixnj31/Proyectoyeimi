async function renderReportes() {
    const container = document.getElementById('pageContent');
    cargando(container, 'Cargando reportes...');
    try {
        const [reportes, incidentes] = await Promise.all([
            API.get('/api/reportes'),
            API.get('/api/incidentes?todos=true')
        ]);
        container.innerHTML = `
            <div class="page-header">
                <h1>Reportes</h1>
                <div style="display:flex;gap:10px">
                    <button class="btn-refresh btn-primary" onclick="renderReportes()">&#8635; Refrescar</button>
                    <button class="btn-primary" onclick="mostrarFormReporte()">+ Nuevo Reporte</button>
                </div>
            </div>
            <div class="table-container">
                <table id="tablaReportes">
                    <thead><tr>
                        <th class="sortable" onclick="ordenarTabla('tablaReportes', this, 'numero')">ID</th>
                        <th class="sortable" onclick="ordenarTabla('tablaReportes', this)">Titulo</th>
                        <th class="sortable" onclick="ordenarTabla('tablaReportes', this)">Incidente</th>
                        <th class="sortable" onclick="ordenarTabla('tablaReportes', this)">Usuario</th>
                        <th class="sortable" onclick="ordenarTabla('tablaReportes', this)">Formato</th>
                        <th class="sortable" onclick="ordenarTabla('tablaReportes', this)">Estado</th>
                        <th class="sortable" onclick="ordenarTabla('tablaReportes', this)">Fecha</th>
                    </tr></thead>
                    <tbody id="tablaReportesBody">
                        ${reportes.map(r => `
                            <tr>
                                <td>${r.id_reporte}</td>
                                <td>${r.titulo}</td>
                                <td>${r.incidente || '-'}</td>
                                <td>${r.nombre} ${r.apellido}</td>
                                <td><span class="badge badge-info">${r.formato}</span></td>
                                <td><span class="badge badge-${r.estado === 'Generado' ? 'success' : r.estado === 'Enviado' ? 'info' : 'warning'}">${r.estado}</span></td>
                                <td>${r.fecha_generacion ? new Date(r.fecha_generacion).toLocaleDateString() : '-'}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
            <div id="modalReporte" class="modal-overlay hidden">
                <div class="modal">
                    <h2>Nuevo Reporte<button class="modal-close" onclick="cerrarModal('modalReporte')">&times;</button></h2>
                    <div class="form-group">
                        <label>Incidente</label>
                        <select id="rIncidente">
                            ${incidentes.map(i => `<option value="${i.id_incidente}">#${i.id_incidente} - ${i.titulo}</option>`).join('')}
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Titulo</label>
                        <input type="text" id="rTitulo">
                    </div>
                    <div class="form-group">
                        <label>Formato</label>
                        <select id="rFormato">
                            <option value="PDF">PDF</option>
                            <option value="Excel">Excel</option>
                            <option value="Word">Word</option>
                            <option value="HTML">HTML</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Observaciones</label>
                        <textarea id="rObservaciones"></textarea>
                    </div>
                    <div class="form-group">
                        <label>Estado</label>
                        <select id="rEstado">
                            <option value="Pendiente">Pendiente</option>
                            <option value="Generado">Generado</option>
                            <option value="Enviado">Enviado</option>
                        </select>
                    </div>
                    <div class="modal-actions">
                        <button class="btn-secondary" onclick="cerrarModal('modalReporte')">Cancelar</button>
                        <button class="btn-primary" id="btnGuardarReporte" onclick="guardarReporte()">Guardar</button>
                    </div>
                </div>
            </div>
        `;
    } catch (e) {
        container.innerHTML = `<div class="error">Error: ${e.message}</div>`;
    }
}

function mostrarFormReporte() {
    abrirModal('modalReporte');
}

async function guardarReporte() {
    const data = {
        id_incidente: parseInt(document.getElementById('rIncidente').value),
        id_usuario: USUARIO_ACTUAL.id_usuario,
        titulo: document.getElementById('rTitulo').value,
        formato: document.getElementById('rFormato').value,
        observaciones: document.getElementById('rObservaciones').value,
        estado: document.getElementById('rEstado').value
    };
    const btn = document.getElementById('btnGuardarReporte');
    deshabilitarBoton(btn, 'Guardando...');
    try {
        await API.post('/api/reportes', data);
        cerrarModal('modalReporte');
        toast('Reporte creado correctamente');
        renderReportes();
    } catch (e) {
        toast('Error: ' + e.message, 'error');
        habilitarBoton(btn);
    }
}
