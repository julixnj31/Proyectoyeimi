let dashboardCharts = [];

function destruirGraficas() {
    dashboardCharts.forEach(c => { try { c.destroy(); } catch (e) {} });
    dashboardCharts = [];
}

async function renderDashboard(silencioso = false) {
    const container = document.getElementById('pageContent');
    if (!silencioso) cargando(container, 'Cargando dashboard...');
    try {
        const data = await API.get('/api/dashboard', true);
        container.innerHTML = `
            <div class="page-header">
                <h1>Dashboard</h1>
                <button class="btn-refresh btn-primary" onclick="renderDashboard()">
                    <span class="refresh-icon">&#8635;</span> Refrescar
                </button>
            </div>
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
            <div class="charts-grid">
                <div class="chart-card">
                    <h3>Incidentes por Estado</h3>
                    <canvas id="chartEstado"></canvas>
                </div>
                <div class="chart-card">
                    <h3>Incidentes por Nivel de Riesgo</h3>
                    <canvas id="chartRiesgo"></canvas>
                </div>
                <div class="chart-card">
                    <h3>Incidentes por Prioridad</h3>
                    <canvas id="chartPrioridad"></canvas>
                </div>
            </div>
            <h3 style="margin-bottom:15px;color:#1a237e">Ultimos Incidentes</h3>
            <div class="table-container">
                <table id="tablaDashboard">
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
        dibujarGraficas(data);
        activarAutoRefresh('dashboard', () => renderDashboard(true), 30000);
    } catch (e) {
        if (!silencioso) container.innerHTML = `<div class="error">Error al cargar dashboard: ${e.message}</div>`;
    }
}

function dibujarGraficas(data) {
    destruirGraficas();
    if (typeof Chart === 'undefined') {
        document.querySelectorAll('.chart-card h3').forEach(h => {
            const nota = document.createElement('p');
            nota.className = 'detalle-vacio';
            nota.textContent = 'Graficas no disponibles (Chart.js no cargo)';
            h.parentElement.appendChild(nota);
        });
        return;
    }
    const colores = ['#1a237e', '#1565c0', '#42a5f5', '#90caf9', '#f57c00', '#2e7d32', '#d32f2f'];
    const porEstado = document.getElementById('chartEstado');
    const porRiesgo = document.getElementById('chartRiesgo');
    const porPrioridad = document.getElementById('chartPrioridad');
    if (porEstado) {
        dashboardCharts.push(new Chart(porEstado, {
            type: 'doughnut',
            data: {
                labels: data.incidentesPorEstado.map(x => x.estado),
                datasets: [{ data: data.incidentesPorEstado.map(x => x.total), backgroundColor: colores, borderWidth: 2 }]
            },
            options: { responsive: true, plugins: { legend: { position: 'bottom' } } }
        }));
    }
    if (porRiesgo) {
        dashboardCharts.push(new Chart(porRiesgo, {
            type: 'bar',
            data: {
                labels: data.incidentesPorRiesgo.map(x => x.riesgo),
                datasets: [{
                    label: 'Incidentes',
                    data: data.incidentesPorRiesgo.map(x => x.total),
                    backgroundColor: data.incidentesPorRiesgo.map(x =>
                        x.riesgo === 'Critico' ? '#d32f2f' : x.riesgo === 'Alto' ? '#f57c00' : x.riesgo === 'Medio' ? '#fbc02d' : '#2e7d32'),
                    borderRadius: 6
                }]
            },
            options: { responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { precision: 0 } } } }
        }));
    }
    if (porPrioridad) {
        dashboardCharts.push(new Chart(porPrioridad, {
            type: 'bar',
            data: {
                labels: data.incidentesPorPrioridad.map(x => x.prioridad),
                datasets: [{
                    label: 'Incidentes',
                    data: data.incidentesPorPrioridad.map(x => x.total),
                    backgroundColor: data.incidentesPorPrioridad.map(x =>
                        x.prioridad === 'Alta' ? '#d32f2f' : x.prioridad === 'Media' ? '#fbc02d' : '#2e7d32'),
                    borderRadius: 6
                }]
            },
            options: { responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { precision: 0 } } } }
        }));
    }
}
