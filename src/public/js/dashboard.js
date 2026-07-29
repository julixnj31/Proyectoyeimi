async function renderDashboard() {
    const container = document.getElementById('pageContent');
    container.innerHTML = '<div style="text-align:center;padding:40px"><h2>Cargando dashboard...</h2></div>';
    try {
        const data = await API.get('/api/dashboard', true);
        container.innerHTML = `
            <div class="page-header"><h1>Dashboard</h1></div>
            <div class="cards">
                <div class="card critical">
                    <div class="card-number">${data.incidentesCriticos}</div>
                    <div class="card-label">Incidentes Criticos</div>
                </div>
                <div class="card warning">
                    <div class="card-number">${data.alertasActivas}</div>
                    <div class="card-label">Alertas Activas</div>
                </div>
                <div class="card">
                    <div class="card-number">${data.totalIncidentes}</div>
                    <div class="card-label">Total Incidentes</div>
                </div>
                <div class="card success">
                    <div class="card-number">${data.totalUsuarios}</div>
                    <div class="card-label">Usuarios Registrados</div>
                </div>
                <div class="card">
                    <div class="card-number">${data.totalEmpresas}</div>
                    <div class="card-label">Empresas</div>
                </div>
            </div>
            <h3 style="margin-bottom:15px;color:#1a237e">Ultimos Incidentes</h3>
            <div class="table-container">
                <table>
                    <thead><tr>
                        <th>ID</th><th>Titulo</th><th>Tipo</th><th>Usuario</th><th>Estado</th><th>Prioridad</th><th>Fecha</th>
                    </tr></thead>
                    <tbody>
                        ${data.ultimosIncidentes.map(i => `
                            <tr>
                                <td>${i.id_incidente}</td>
                                <td>${i.titulo}</td>
                                <td>${i.tipo_incidente}</td>
                                <td>${i.nombre} ${i.apellido}</td>
                                <td><span class="badge badge-${i.estado === 'Cerrado' ? 'success' : i.estado === 'En Proceso' ? 'warning' : 'danger'}">${i.estado}</span></td>
                                <td><span class="badge badge-${i.prioridad === 'Alta' ? 'danger' : i.prioridad === 'Media' ? 'warning' : 'info'}">${i.prioridad}</span></td>
                                <td>${new Date(i.fecha_reporte).toLocaleDateString()}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    } catch (e) {
        container.innerHTML = `<div class="error">Error al cargar dashboard: ${e.message}</div>`;
    }
}