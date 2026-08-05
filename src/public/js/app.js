let USUARIO_ACTUAL = null;

/* ============================================================
   UTILIDADES GLOBALES (toasts, modales, loaders, tablas, refresh)
   ============================================================ */

function toast(mensaje, tipo = 'success') {
    const contenedor = document.getElementById('toastContainer');
    if (!contenedor) return;
    const iconos = { success: '\u2713', error: '\u2715', info: '\u2139' };
    const t = document.createElement('div');
    t.className = `toast toast-${tipo}`;
    t.innerHTML = `<span class="toast-icon">${iconos[tipo] || '\u2139'}</span><span>${mensaje}</span>`;
    contenedor.appendChild(t);
    requestAnimationFrame(() => t.classList.add('show'));
    setTimeout(() => {
        t.classList.remove('show');
        setTimeout(() => t.remove(), 300);
    }, 3200);
}

let confirmCallback = null;
function confirmar(mensaje, onConfirmar) {
    document.getElementById('confirmMensaje').textContent = mensaje;
    confirmCallback = onConfirmar;
    document.getElementById('modalConfirmacion').classList.remove('hidden');
}
function confirmarAccion() {
    const cb = confirmCallback;
    confirmCallback = null;
    cerrarModal('modalConfirmacion');
    if (cb) cb();
}
function cancelarConfirmacion() {
    confirmCallback = null;
    cerrarModal('modalConfirmacion');
}

function cargando(contenedor, mensaje = 'Cargando...') {
    contenedor.innerHTML = `<div class="loader-wrapper"><div class="spinner"></div><p>${mensaje}</p></div>`;
}

function deshabilitarBoton(btn, texto = 'Guardando...') {
    if (!btn) return;
    btn.disabled = true;
    btn.dataset.texto = btn.innerHTML;
    btn.innerHTML = `<span class="spinner-small"></span> ${texto}`;
}
function habilitarBoton(btn) {
    if (!btn) return;
    btn.disabled = false;
    if (btn.dataset.texto) btn.innerHTML = btn.dataset.texto;
}

function abrirModal(id, primerCampo) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove('hidden');
    requestAnimationFrame(() => {
        const campo = primerCampo ? document.getElementById(primerCampo) : modal.querySelector('input, select, textarea');
        if (campo) campo.focus();
    });
}

function cerrarModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.add('hidden');
}

document.addEventListener('click', e => {
    if (e.target.classList && e.target.classList.contains('modal-overlay')) {
        e.target.classList.add('hidden');
    }
});
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay:not(.hidden)').forEach(m => m.classList.add('hidden'));
    }
});

function ordenarTabla(tablaId, th, tipo = 'texto') {
    const tabla = document.getElementById(tablaId);
    if (!tabla) return;
    const tbody = tabla.querySelector('tbody');
    const filas = Array.from(tbody.querySelectorAll('tr'));
    const idx = Array.from(tabla.querySelectorAll('th')).indexOf(th);
    const asc = th.dataset.orden !== 'asc';
    filas.sort((a, b) => {
        const va = a.cells[idx] ? a.cells[idx].textContent.trim() : '';
        const vb = b.cells[idx] ? b.cells[idx].textContent.trim() : '';
        if (tipo === 'numero') {
            const na = parseFloat(va) || 0, nb = parseFloat(vb) || 0;
            return asc ? na - nb : nb - na;
        }
        return asc ? va.localeCompare(vb, 'es') : vb.localeCompare(va, 'es');
    });
    filas.forEach(f => tbody.appendChild(f));
    th.dataset.orden = asc ? 'asc' : 'desc';
    tabla.querySelectorAll('th').forEach(h => { if (h !== th) delete h.dataset.orden; });
}

const autoRefreshTimers = {};
function activarAutoRefresh(pagina, fn, ms = 30000) {
    if (autoRefreshTimers[pagina]) clearInterval(autoRefreshTimers[pagina]);
    autoRefreshTimers[pagina] = setInterval(() => {
        if (document.querySelector('.modal-overlay:not(.hidden)')) return;
        fn();
    }, ms);
}
function detenerAutoRefresh() {
    Object.keys(autoRefreshTimers).forEach(p => {
        clearInterval(autoRefreshTimers[p]);
        delete autoRefreshTimers[p];
    });
}

function mostrarLogin() {
    document.getElementById('loginContainer').classList.remove('hidden');
    document.getElementById('mainContainer').classList.add('hidden');
    document.getElementById('loginContainer').innerHTML = `
        <div class="login-card">
            <h1>Sistema de Seguridad</h1>
            <p>Gestion de Incidentes Informaticos</p>
            <div class="form-group">
                <label>Correo electronico</label>
                <input type="email" id="loginEmail" placeholder="correo@empresa.com" autofocus>
            </div>
            <div class="form-group">
                <label>Contrasena</label>
                <input type="password" id="loginPassword" placeholder="••••••">
            </div>
            <button class="btn-primary" onclick="iniciarSesion()">Iniciar Sesion</button>
            <div id="loginError" class="login-error"></div>
        </div>
    `;
    document.getElementById('loginPassword').addEventListener('keydown', e => {
        if (e.key === 'Enter') iniciarSesion();
    });
}

async function iniciarSesion() {
    const correo = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const errorDiv = document.getElementById('loginError');
    try {
        const res = await API.post('/api/login', { correo, password }, false);
        API.setToken(res.token);
        USUARIO_ACTUAL = res;
        document.getElementById('loginContainer').classList.add('hidden');
        document.getElementById('mainContainer').classList.remove('hidden');
        document.getElementById('userInfoSidebar').textContent = res.nombre + ' ' + res.apellido;
        toast('Bienvenido, ' + res.nombre + ' ' + res.apellido);
        navegar('dashboard');
    } catch (e) {
        errorDiv.textContent = 'Credenciales invalidas';
    }
}

function cerrarSesion() {
    API.setToken(null);
    USUARIO_ACTUAL = null;
    mostrarLogin();
}

function navegar(pagina) {
    detenerAutoRefresh();
    document.querySelectorAll('.nav-item').forEach(a => a.classList.remove('active'));
    const navItem = document.querySelector(`.nav-item[data-page="${pagina}"]`);
    if (navItem) navItem.classList.add('active');

    switch(pagina) {
        case 'dashboard': renderDashboard(); break;
        case 'usuarios': renderUsuarios(); break;
        case 'empresas': renderEmpresas(); break;
        case 'incidentes': renderIncidentes(); break;
        case 'alertas': renderAlertas(); break;
        case 'reportes': renderReportes(); break;
        case 'configuracion': renderConfiguracion(); break;
    }
}

mostrarLogin();