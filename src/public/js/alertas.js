async function renderAlertas() {
    const container = document.getElementById('pageContent');
    container.innerHTML = `<div style="text-align:center;padding:40px"><h2>Cargando...</h2></div>`;
    try {
        const [alertas, activas] = await Promise.all([
            API.get('/api/alertas'),
            API.get('/api/alertas?activas=true')
        ]);
        container.innerHTML = `
            <div class="page-header">
                <h1>Alertas</h1>
                <div><span class="badge badge-danger">${activas.length} activas</span></div>
            </div>
            <div class="search-bar">
                <input type="text" id="buscarAlerta" placeholder="Buscar alerta..." oninput="filtrarAlertas()">
                <select id="filtroAlerta" onchange="filtrarAlertas()">
                    <option value="">Todas</option>
                    <option value="Activa">Activas</option>
                    <option value="Atendida">Atendidas</option>
                </select>
            </div>
            <div class="table-container">
                <table>
                    <thead><tr>
                        <th>ID</th><th>Tipo</th><th>Descripcion</th><th>Incidente</th><th>Estado</th><th>Fecha</th><th>Accion</th>
                    </tr></thead>
                    <tbody id="tablaAlertas">
                        ${alertas.map(a => `
                            <tr>
                                <td>${a.id_alerta}</td>
                                <td>${a.tipo}</td>
                                <td>${a.descripcion}</td>
                                <td>${a.incidente_titulo || '-'}</td>
                                <td><span class="badge badge-${a.estado === 'Atendida' ? 'success' : 'danger'}">${a.estado}</span></td>
                                <td>${new Date(a.fecha_generacion).toLocaleString()}</td>
                                <td>
                                    ${a.estado === 'Activa' ? `<button class="btn-success" onclick="atenderAlerta(${a.id_alerta})">Atender</button>` : '-'}
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    } catch (e) {
        container.innerHTML = `<div class="error">Error: ${e.message}</div>`;
    }
}

function filtrarAlertas() {
    const texto = document.getElementById('buscarAlerta').value.toLowerCase();
    const filtro = document.getElementById('filtroAlerta').value;
    document.querySelectorAll('#tablaAlertas tr').forEach(tr => {
        const tds = tr.querySelectorAll('td');
        const cumpleTexto = tds[2]?.textContent.toLowerCase().includes(texto);
        const cumpleFiltro = !filtro || tds[4]?.textContent === filtro;
        tr.style.display = cumpleTexto && cumpleFiltro ? '' : 'none';
    });
}

async function atenderAlerta(id) {
    try {
        await API.put(`/api/alertas/${id}/atender`);
        renderAlertas();
    } catch (e) { alert('Error: ' + e.message); }
}