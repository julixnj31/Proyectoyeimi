async function renderConfiguracion() {
    const container = document.getElementById('pageContent');
    cargando(container, 'Cargando configuracion...');
    try {
        const [roles, tipos, auditorias, normativas, cumplimientos] = await Promise.all([
            API.get('/api/roles'),
            API.get('/api/tipos-incidente'),
            API.get('/api/auditorias'),
            API.get('/api/normativas').catch(() => []),
            API.get('/api/cumplimientos').catch(() => [])
        ]);
        container.innerHTML = `
            <div class="page-header">
                <h1>Configuracion</h1>
                <button class="btn-refresh btn-primary" onclick="renderConfiguracion()">&#8635; Refrescar</button>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px">
                <div class="table-container" style="margin-bottom:20px">
                    <h3 style="padding:15px;color:#1a237e">Roles del Sistema</h3>
                    <table>
                        <thead><tr><th>ID</th><th>Nombre</th><th>Descripcion</th></tr></thead>
                        <tbody>${roles.map(r => `<tr><td>${r.id_rol}</td><td>${r.nombre}</td><td>${r.descripcion || '-'}</td></tr>`).join('')}</tbody>
                    </table>
                </div>
                <div class="table-container" style="margin-bottom:20px">
                    <h3 style="padding:15px;color:#1a237e">Tipos de Incidente</h3>
                    <table>
                        <thead><tr><th>ID</th><th>Nombre</th><th>Descripcion</th></tr></thead>
                        <tbody>${tipos.map(t => `<tr><td>${t.id_tipo}</td><td>${t.nombre}</td><td>${t.descripcion || '-'}</td></tr>`).join('')}</tbody>
                    </table>
                </div>
            </div>
            ${normativas.length ? `<div class="table-container" style="margin-bottom:20px">
                <h3 style="padding:15px;color:#1a237e">Normativas</h3>
                <table>
                    <thead><tr><th>ID</th><th>Nombre</th><th>Publicacion</th></tr></thead>
                    <tbody>${normativas.map(n => `<tr><td>${n.id_normativa}</td><td>${n.nombre}</td><td>${new Date(n.fecha_publicacion).toLocaleDateString()}</td></tr>`).join('')}</tbody>
                </table>
            </div>` : ''}
            <div class="table-container">
                <h3 style="padding:15px;color:#1a237e">Auditoria / Historial de Actividades</h3>
                <table>
                    <thead><tr><th>ID</th><th>Usuario</th><th>Accion</th><th>Detalle</th><th>Fecha</th></tr></thead>
                    <tbody>${auditorias.slice(0, 20).map(a => `
                        <tr><td>${a.id_auditoria}</td><td>${a.usuario}</td><td>${a.accion}</td><td>${a.detalle || '-'}</td><td>${new Date(a.fecha).toLocaleString()}</td></tr>
                    `).join('')}</tbody>
                </table>
                ${auditorias.length > 20 ? '<p style="padding:10px;text-align:center;color:#666">Mostrando los ultimos 20 registros</p>' : ''}
            </div>
        `;
    } catch (e) {
        container.innerHTML = `<div class="error">Error: ${e.message}</div>`;
    }
}
